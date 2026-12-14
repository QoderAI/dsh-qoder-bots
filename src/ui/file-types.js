// Declarative allow-list. Unrecognised or active formats fall back to a download.
const formats = {
  image: ['png', 'jpg', 'jpeg', 'gif', 'webp'],
  table: ['csv', 'tsv'],
  diff: ['diff', 'patch'],
  markdown: ['md', 'markdown'],
  json: ['json'],
  text: [
    'txt',
    'log',
    'js',
    'ts',
    'jsx',
    'tsx',
    'css',
    'html',
    'py',
    'go',
    'yaml',
    'yml',
    'sh',
    'rs',
    'java',
    'toml',
    'sql',
    'xml',
    'ini',
    'jsonl',
    'ndjson',
  ],
}
const lookup = new Map(Object.entries(formats).flatMap(([kind, exts]) => exts.map((ext) => [ext, kind])))
export function fileKind(filename, contentType) {
  const ext = filename.toLowerCase().split('.').at(-1)
  if (lookup.has(ext)) return lookup.get(ext)
  if (!filename.includes('.') && /^image\/(?:png|jpeg|gif|webp)$/i.test(contentType)) return 'image'
  return 'download'
}
export function previewText(kind, value) {
  if (kind === 'json' && value.length <= 32000 && !/\d{16}|\d[eE][+-]?\d/.test(value)) {
    try {
      return JSON.stringify(JSON.parse(value), null, 2)
    } catch {}
  }
  return value
}
