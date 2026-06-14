/**
 * 日期格式化
 * @param dateStr - 日期字符串或时间戳
 * @param format - 格式模板，默认 'yyyy-MM-dd HH:mm:ss'
 */
export function formatDate(
  dateStr: string | number,
  format = 'yyyy-MM-dd HH:mm:ss',
): string {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return '-'

  const pad = (n: number) => String(n).padStart(2, '0')
  const map: Record<string, string> = {
    yyyy: String(d.getFullYear()),
    MM: pad(d.getMonth() + 1),
    dd: pad(d.getDate()),
    HH: pad(d.getHours()),
    mm: pad(d.getMinutes()),
    ss: pad(d.getSeconds()),
  }

  return format.replace(/yyyy|MM|dd|HH|mm|ss/g, (k) => map[k])
}

/**
 * 金额格式化（分→元）
 * @param amount - 金额（BigDecimal 字符串或数字）
 * @param decimals - 小数位数，默认 2
 */
export function formatAmount(amount: number | string, decimals = 2): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  if (isNaN(num)) return '¥0.00'
  return `¥${num.toFixed(decimals)}`
}

/**
 * 手机号脱敏：138****8000
 */
export function maskPhone(phone: string): string {
  if (!phone || phone.length !== 11) return phone
  return `${phone.slice(0, 3)}****${phone.slice(7)}`
}
