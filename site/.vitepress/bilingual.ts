import type MarkdownIt from 'markdown-it'

const LABEL_EN = '【原文】'
const LABEL_ZH = '【译文】'

/**
 * 判断段落是否以指定标签开头（允许 **【原文】** 这种加粗写法）
 */
function startsWithLabel(content: string, label: string): boolean {
  const c = content.trimStart()
  return c.startsWith(label) || c.startsWith(`**${label}**`)
}

/**
 * 去掉行内内容里的标签文字（含加粗包裹），保留其余 markdown 行内格式
 */
function stripLabelFromInline(inline: any, label: string) {
  inline.content = inline.content.replace(label, '').trimStart()

  const children = inline.children || []
  for (let i = 0; i < children.length; i++) {
    const child = children[i]
    if (child.type === 'text' && child.content.includes(label)) {
      child.content = child.content.replace(label, '').replace(/^\s+/, '')
      // 若标签被 strong 包裹且去掉后为空，则一并移除空的 strong 包裹，避免渲染出空 <strong>
      const prev = children[i - 1]
      const next = children[i + 1]
      if (
        child.content === '' &&
        prev?.type === 'strong_open' &&
        next?.type === 'strong_close'
      ) {
        children.splice(i - 1, 3)
      }
      break
    }
  }

  // 去掉标签后行首可能残留空格或空 text token，逐个规整直到遇到第一个非空文本
  let done = false
  for (const c of children) {
    if (c.type !== 'text' || done) continue
    c.content = c.content.replace(/^\s+/, '')
    if (c.content !== '') done = true
  }
}

function htmlBlock(state: any, content: string) {
  const token = new state.Token('html_block', '', 0)
  token.content = content
  return token
}

/**
 * 把连续的 【原文】/【译文】 两个段落包成一组左右对照的双栏卡片：
 *
 *   <div class="bi-pair">
 *     <p class="bi-col bi-en">...</p>
 *     <p class="bi-col bi-zh">...</p>
 *   </div>
 */
export function bilingualPlugin(md: MarkdownIt) {
  md.core.ruler.push('bilingual_pairs', (state: any) => {
    const tokens = state.tokens
    const out: any[] = []

    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i]
      const isParaOpen =
        t.type === 'paragraph_open' && tokens[i + 1]?.type === 'inline'

      if (isParaOpen && startsWithLabel(tokens[i + 1].content, LABEL_EN)) {
        const zhOpen = tokens[i + 3]
        const zhInline = tokens[i + 4]
        const paired =
          zhOpen?.type === 'paragraph_open' &&
          zhInline?.type === 'inline' &&
          startsWithLabel(zhInline.content, LABEL_ZH)

        if (paired) {
          stripLabelFromInline(tokens[i + 1], LABEL_EN)
          stripLabelFromInline(zhInline, LABEL_ZH)

          t.attrJoin('class', 'bi-col bi-en')
          zhOpen.attrJoin('class', 'bi-col bi-zh')

          out.push(htmlBlock(state, '<div class="bi-pair">'))
          out.push(
            tokens[i],
            tokens[i + 1],
            tokens[i + 2],
            tokens[i + 3],
            tokens[i + 4],
            tokens[i + 5]
          )
          out.push(htmlBlock(state, '</div>'))
          i += 5
          continue
        }
      }

      out.push(t)
    }

    state.tokens = out
  })
}
