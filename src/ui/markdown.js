import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({ html: false, breaks: true, linkify: true }).disable('image')
// Match punctuation as spaces of equal length. markdown-it slices the original
// input by these offsets, so punctuation, link labels and explicit URLs survive.
for (const method of ['test', 'match', 'matchAtStart']) {
  const original = md.linkify[method].bind(md.linkify)
  md.linkify[method] = (value) => original(value.replace(/[，。；！？、：“”‘’《》（）【】]/g, ' '))
}
md.renderer.rules.table_open = () =>
  '<div class="qb-table-wrap" tabindex="0" role="region" aria-label="数据表格"><table>'
md.renderer.rules.table_close = () => '</table></div>'
md.renderer.rules.link_open = (tokens, i, options, env, renderer) => {
  tokens[i].attrSet('target', '_blank')
  tokens[i].attrSet('rel', 'noopener noreferrer')
  return renderer.renderToken(tokens, i, options)
}
export const renderMarkdown = (text) => md.render(text)
