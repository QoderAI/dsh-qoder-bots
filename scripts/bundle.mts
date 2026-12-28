/**
 * Bundle `lib/types/index.js` and `lib/types/bot-route.js` into `lib/index.js`
 * and `lib/bot-route.js` while keeping `peerDependencies` and runtime
 * `dependencies` external (matching DSH plugin loader conventions).
 */
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build, type BuildOptions } from 'esbuild'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')) as {
  peerDependencies?: Record<string, string>
  dependencies?: Record<string, string>
}

const externalPackages = [
  ...Object.keys(pkg.peerDependencies ?? {}),
  ...Object.keys(pkg.dependencies ?? {}),
]
const external = externalPackages.flatMap(name => [name, `${name}/*`])

const shared: BuildOptions = {
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'es2024',
  external,
  logLevel: 'info',
}

// Pre-bundle @novnc/novnc into a lazy factory module (`virtual:novnc-lazy`) so:
//   1. core/util/browser.js's single top-level await is rewritten for IIFE output.
//   2. noVNC's DOM/canvas/WebCodecs probes execute lazily only when a live VNC
//      stream is actually mounted in a real browser DOM (keeping initial client.js
//      boot zero-cost and headless VM slot verification completely DOM-free).
const novncIifeCompat = {
  name: 'novnc-iife-compat',
  setup(b: import('esbuild').PluginBuild) {
    b.onLoad({ filter: /@novnc[\\/]novnc[\\/]core[\\/]util[\\/]browser\.js$/ }, ({ path }) => {
      const src = readFileSync(path, 'utf8').replace(
        'supportsWebCodecsH264Decode = await _checkWebCodecsH264DecodeSupport();',
        'supportsWebCodecsH264Decode = false; _checkWebCodecsH264DecodeSupport().then(v => { supportsWebCodecsH264Decode = v; }).catch(() => {});',
      )
      return { contents: src, loader: 'js' }
    })
  },
}

const novncBundle = await build({
  stdin: {
    contents: "import RFB from '@novnc/novnc'; export default RFB;",
    resolveDir: root,
    loader: 'js',
  },
  bundle: true,
  write: false,
  format: 'iife',
  globalName: '__novncExports',
  target: 'es2022',
  platform: 'browser',
  plugins: [novncIifeCompat],
  logLevel: 'warning',
})
const novncCode = novncBundle.outputFiles[0]!.text

const lazyNovncPlugin = {
  name: 'lazy-novnc',
  setup(b: import('esbuild').PluginBuild) {
    b.onResolve({ filter: /^virtual:novnc-lazy$/ }, () => ({
      path: 'virtual:novnc-lazy',
      namespace: 'novnc-lazy',
    }))
    b.onLoad({ filter: /.*/, namespace: 'novnc-lazy' }, () => ({
      loader: 'js',
      contents: `
let cachedRfb = null;
export function getNovncRfb() {
  if (cachedRfb) return cachedRfb;
  ${novncCode}
  cachedRfb = __novncExports.default || __novncExports;
  return cachedRfb;
}
`,
    }))
  },
}

await Promise.all([
  build({
    entryPoints: [resolve(root, 'src/ui/studio.jsx')],
    bundle: true, format: 'iife', target: 'es2022', platform: 'browser',
    plugins: [lazyNovncPlugin],
    loader: { '.css': 'text' },
    banner: { js: '// Generated from src/ui/studio.jsx by npm run build.' },
    outfile: resolve(root, 'client.js'),
  }),
  build({
    ...shared,
    entryPoints: [resolve(root, 'lib/types/index.js')],
    outfile: resolve(root, 'lib/index.js'),
  }),
  build({
    ...shared,
    entryPoints: [resolve(root, 'lib/types/bot-route.js')],
    outfile: resolve(root, 'lib/bot-route.js'),
  }),
])
