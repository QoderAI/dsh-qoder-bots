/**
 * Loopback (`127.0.0.1`) WebSocket upgrade bridge for Qoder Cloud Agents
 * `/sessions/{id}/browser/livestream` (noVNC RFB / CDP screencast).
 *
 * Why this exists:
 *   1. When Qoder Cloud Agents returns a signed `DesktopGateway` URL (`wss://...`)
 *      from `GET /sessions/{id}/browser/status`, the browser connects directly
 *      to that signed URL without touching this proxy.
 *   2. When `DesktopGateway` is not configured (or for per-session BrowserUse
 *      sandboxes bridged directly by `cloud-agents-service`), the upstream
 *      WebSocket endpoint `/api/v1/cloud/sessions/{id}/browser/livestream`
 *      requires `Authorization: Bearer <QODER_PAT>`. Browser `new WebSocket()`
 *      cannot attach custom HTTP headers, and `QODER_PAT` must NEVER be sent
 *      to browser JavaScript.
 *
 * `LiveStreamProxy` mints short-lived, single-use random capability tickets on
 * `ws://127.0.0.1:<ephemeral-port>/livestream?ticket=<token>`, upgrades the
 * local loopback socket, dials the upstream `ws:` / `wss:` endpoint with the
 * Host's `Authorization` header, and pipes raw RFB frames bidirectionally.
 *
 * @module dsh-qoder-bots/live-stream-proxy
 */

import { randomBytes } from 'node:crypto'
import { createServer, type IncomingMessage, type Server } from 'node:http'
import { connect as netConnect, type AddressInfo, type Socket } from 'node:net'
import type { Duplex } from 'node:stream'
import { connect as tlsConnect } from 'node:tls'

export interface UpstreamLivestreamTarget {
  readonly url: string
  readonly headers: Readonly<Record<string, string>>
}

interface StreamTicketEntry {
  readonly target: UpstreamLivestreamTarget
  readonly expiresAt: number
}

const DEFAULT_TICKET_TTL_MS = 60_000
const MAX_PENDING_TICKETS = 128
const UPSTREAM_HANDSHAKE_TIMEOUT_MS = 20_000
const MAX_UPSTREAM_HEADER_BYTES = 32 * 1024

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

export class LiveStreamProxy {
  private readonly ticketTtlMs: number
  private readonly tickets = new Map<string, StreamTicketEntry>()
  private readonly activeSockets = new Set<Duplex>()
  private server: Server | undefined
  private listenPromise: Promise<number> | undefined
  private closed = false

  constructor(options?: { readonly ticketTtlMs?: number | undefined }) {
    this.ticketTtlMs = Math.max(1_000, options?.ticketTtlMs ?? DEFAULT_TICKET_TTL_MS)
  }

  /** Mint a single-use `ws://127.0.0.1:<port>/livestream?ticket=...` URL for `target`. */
  async mintStreamUrl(target: UpstreamLivestreamTarget): Promise<string> {
    if (this.closed) {
      throw new Error('LiveStreamProxy is disposed')
    }
    const parsed = new URL(target.url)
    if (parsed.protocol !== 'ws:' && parsed.protocol !== 'wss:') {
      throw new Error(`Unsupported livestream protocol "${parsed.protocol}"`)
    }
    const port = await this.ensureListening()
    this.sweepExpiredTickets()
    while (this.tickets.size >= MAX_PENDING_TICKETS) {
      const oldest = this.tickets.keys().next().value
      if (oldest === undefined) break
      this.tickets.delete(oldest)
    }
    const ticket = randomBytes(24).toString('base64url')
    this.tickets.set(ticket, {
      target,
      expiresAt: Date.now() + this.ticketTtlMs,
    })
    return `ws://127.0.0.1:${port}/livestream?ticket=${encodeURIComponent(ticket)}`
  }

  async close(): Promise<void> {
    this.closed = true
    this.tickets.clear()
    for (const sock of this.activeSockets) {
      try { sock.destroy() } catch { /* noop */ }
    }
    this.activeSockets.clear()
    const srv = this.server
    this.server = undefined
    this.listenPromise = undefined
    if (srv !== undefined) {
      await new Promise<void>((resolve) => {
        srv.close(() => resolve())
      })
    }
  }

  private sweepExpiredTickets(): void {
    const now = Date.now()
    for (const [key, entry] of this.tickets) {
      if (entry.expiresAt <= now) {
        this.tickets.delete(key)
      }
    }
  }

  private ensureListening(): Promise<number> {
    if (this.listenPromise !== undefined) return this.listenPromise
    this.listenPromise = new Promise<number>((resolve, reject) => {
      const srv = createServer((_req, res) => {
        res.writeHead(426, {
          'content-type': 'text/plain; charset=utf-8',
          upgrade: 'websocket',
        })
        res.end('WebSocket Upgrade Required')
      })
      srv.on('upgrade', (req, socket, head) => {
        this.handleUpgrade(req, socket, head)
      })
      srv.once('error', (err) => {
        if (this.server === undefined) {
          this.listenPromise = undefined
          reject(err)
        }
      })
      srv.listen(0, '127.0.0.1', () => {
        srv.unref()
        this.server = srv
        const addr = srv.address() as AddressInfo | null
        if (!addr || typeof addr.port !== 'number') {
          reject(new Error('Failed to bind LiveStreamProxy loopback port'))
          return
        }
        resolve(addr.port)
      })
    })
    return this.listenPromise
  }

  private trackSocket(sock: Duplex): void {
    this.activeSockets.add(sock)
    sock.once('close', () => {
      this.activeSockets.delete(sock)
    })
  }

  private rejectUpgrade(socket: Duplex, statusLine: string, message: string): void {
    try {
      const body = Buffer.from(message, 'utf8')
      socket.write(
        `HTTP/1.1 ${statusLine}\r\n` +
        'Content-Type: text/plain; charset=utf-8\r\n' +
        `Content-Length: ${body.length}\r\n` +
        'Connection: close\r\n\r\n',
      )
      socket.end(body)
    } catch {
      socket.destroy()
    }
  }

  private handleUpgrade(req: IncomingMessage, clientSocket: Duplex, clientHead: Buffer): void {
    if (this.closed) {
      this.rejectUpgrade(clientSocket, '503 Service Unavailable', 'Proxy closed')
      return
    }
    this.trackSocket(clientSocket)
    if ('setNoDelay' in clientSocket && typeof (clientSocket as Socket).setNoDelay === 'function') {
      ;(clientSocket as Socket).setNoDelay(true)
    }

    let parsedReqUrl: URL
    try {
      parsedReqUrl = new URL(req.url ?? '/', 'http://127.0.0.1')
    } catch {
      this.rejectUpgrade(clientSocket, '400 Bad Request', 'Invalid request URL')
      return
    }
    if (parsedReqUrl.pathname !== '/livestream') {
      this.rejectUpgrade(clientSocket, '404 Not Found', 'Unknown livestream route')
      return
    }
    const ticket = parsedReqUrl.searchParams.get('ticket') ?? ''
    const entry = ticket ? this.tickets.get(ticket) : undefined
    if (ticket) {
      // Single-use ticket: consume immediately so it cannot be replayed.
      this.tickets.delete(ticket)
    }
    if (!entry || entry.expiresAt <= Date.now()) {
      this.rejectUpgrade(clientSocket, '401 Unauthorized', 'Invalid or expired livestream ticket')
      return
    }

    const wsKey = typeof req.headers['sec-websocket-key'] === 'string'
      ? sanitizeHeaderValue(req.headers['sec-websocket-key'])
      : ''
    if (!wsKey) {
      this.rejectUpgrade(clientSocket, '400 Bad Request', 'Missing Sec-WebSocket-Key')
      return
    }
    const wsVersion = typeof req.headers['sec-websocket-version'] === 'string'
      ? sanitizeHeaderValue(req.headers['sec-websocket-version'])
      : '13'
    const rawProto = req.headers['sec-websocket-protocol']
    const wsProto = Array.isArray(rawProto)
      ? sanitizeHeaderValue(rawProto.join(', '))
      : (typeof rawProto === 'string' ? sanitizeHeaderValue(rawProto) : '')

    const upstreamUrl = new URL(entry.target.url)
    const isTls = upstreamUrl.protocol === 'wss:'
    const port = upstreamUrl.port ? Number(upstreamUrl.port) : (isTls ? 443 : 80)
    const requestPath = `${upstreamUrl.pathname || '/'}${upstreamUrl.search}`

    const upstreamSocket: Socket = isTls
      ? tlsConnect({
          host: upstreamUrl.hostname,
          port,
          servername: upstreamUrl.hostname,
        })
      : netConnect({
          host: upstreamUrl.hostname,
          port,
        })
    this.trackSocket(upstreamSocket)
    upstreamSocket.setNoDelay(true)

    let handshakeDone = false
    let headerBuf = Buffer.alloc(0)

    const handshakeTimer = setTimeout(() => {
      if (!handshakeDone) {
        this.rejectUpgrade(clientSocket, '504 Gateway Timeout', 'Upstream livestream handshake timed out')
        upstreamSocket.destroy()
      }
    }, UPSTREAM_HANDSHAKE_TIMEOUT_MS)
    handshakeTimer.unref()

    const cleanupBoth = (): void => {
      clearTimeout(handshakeTimer)
      if (!clientSocket.destroyed) clientSocket.destroy()
      if (!upstreamSocket.destroyed) upstreamSocket.destroy()
    }

    clientSocket.once('error', cleanupBoth)
    clientSocket.once('close', () => {
      clearTimeout(handshakeTimer)
      if (!upstreamSocket.destroyed) upstreamSocket.destroy()
    })
    upstreamSocket.once('error', () => {
      if (!handshakeDone) {
        clearTimeout(handshakeTimer)
        this.rejectUpgrade(clientSocket, '502 Bad Gateway', 'Upstream livestream connection failed')
      }
      cleanupBoth()
    })
    upstreamSocket.once('close', () => {
      clearTimeout(handshakeTimer)
      if (!clientSocket.destroyed) clientSocket.destroy()
    })

    const sendUpgradeRequest = (): void => {
      const lines = [
        `GET ${requestPath} HTTP/1.1`,
        `Host: ${sanitizeHeaderValue(upstreamUrl.host)}`,
        'Upgrade: websocket',
        'Connection: Upgrade',
        `Sec-WebSocket-Key: ${wsKey}`,
        `Sec-WebSocket-Version: ${wsVersion}`,
      ]
      if (wsProto) {
        lines.push(`Sec-WebSocket-Protocol: ${wsProto}`)
      }
      for (const [k, v] of Object.entries(entry.target.headers)) {
        const key = k.trim()
        const lower = key.toLowerCase()
        if (!key || lower === 'host' || lower === 'upgrade' || lower === 'connection' || lower.startsWith('sec-websocket-')) {
          continue
        }
        lines.push(`${key}: ${sanitizeHeaderValue(v)}`)
      }
      lines.push('', '')
      upstreamSocket.write(lines.join('\r\n'))
    }

    if (isTls) {
      upstreamSocket.once('secureConnect', sendUpgradeRequest)
    } else {
      upstreamSocket.once('connect', sendUpgradeRequest)
    }

    const onUpstreamData = (chunk: Buffer): void => {
      if (handshakeDone) {
        if (!clientSocket.destroyed) clientSocket.write(chunk)
        return
      }
      headerBuf = Buffer.concat([headerBuf, chunk])
      const headerEnd = headerBuf.indexOf('\r\n\r\n')
      if (headerEnd < 0) {
        if (headerBuf.length > MAX_UPSTREAM_HEADER_BYTES) {
          clearTimeout(handshakeTimer)
          this.rejectUpgrade(clientSocket, '502 Bad Gateway', 'Upstream response headers too large')
          upstreamSocket.destroy()
        }
        return
      }

      clearTimeout(handshakeTimer)
      const rawHeaders = headerBuf.subarray(0, headerEnd + 4)
      const rest = headerBuf.subarray(headerEnd + 4)
      headerBuf = Buffer.alloc(0)

      const firstLineEnd = rawHeaders.indexOf('\r\n')
      const statusLine = rawHeaders.subarray(0, firstLineEnd >= 0 ? firstLineEnd : rawHeaders.length).toString('latin1')
      if (!/^HTTP\/1\.[01]\s+101\b/i.test(statusLine)) {
        this.rejectUpgrade(clientSocket, '502 Bad Gateway', `Upstream rejected livestream upgrade (${statusLine})`)
        upstreamSocket.destroy()
        return
      }

      handshakeDone = true
      clientSocket.write(rawHeaders)
      if (rest.length > 0) {
        clientSocket.write(rest)
      }
      if (clientHead.length > 0) {
        upstreamSocket.write(clientHead)
      }
      clientSocket.on('data', (clientChunk: Buffer) => {
        if (!upstreamSocket.destroyed) upstreamSocket.write(clientChunk)
      })
      clientSocket.resume()
    }

    upstreamSocket.on('data', onUpstreamData)
  }
}
