import DOMPurify from 'dompurify'

/**
 * XSS 过滤：净化 HTML 字符串
 * 用于 v-html / dangerouslySetInnerHTML 渲染前
 * 注意：仅使用 DOMPurify，禁止自定义过滤逻辑
 */
export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [
      'p', 'br', 'b', 'i', 'u', 's', 'em', 'strong',
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'ul', 'ol', 'li', 'a', 'img', 'blockquote',
      'pre', 'code', 'span', 'div',
    ],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'class', 'width', 'height'],
  })
}

/** HTML 实体转义（无需富文本时使用） */
export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
  }
  return text.replace(/[&<>"']/g, (c) => map[c])
}
