/** localStorage 封装，统一异常处理与 JSON 序列化 */

function getItem<T = string>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return null
    return JSON.parse(raw) as T
  } catch {
    return localStorage.getItem(key) as T | null
  }
}

function setItem(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    localStorage.setItem(key, String(value))
  }
}

function removeItem(key: string): void {
  localStorage.removeItem(key)
}

export const storage = { getItem, setItem, removeItem }
