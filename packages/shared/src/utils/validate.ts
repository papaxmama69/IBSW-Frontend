/** 手机号正则：1 开头 + 3-9 + 9 位数字 */
const PHONE_REGEX = /^1[3-9]\d{9}$/

/** 密码长度范围 */
const PASSWORD_MIN_LENGTH = 6
const PASSWORD_MAX_LENGTH = 128

/** 用户名长度范围 */
const USERNAME_MIN_LENGTH = 3
const USERNAME_MAX_LENGTH = 64

export function isPhone(value: string): boolean {
  return PHONE_REGEX.test(value)
}

export function isPasswordValid(value: string): boolean {
  return value.length >= PASSWORD_MIN_LENGTH && value.length <= PASSWORD_MAX_LENGTH
}

export function isUsernameValid(value: string): boolean {
  return value.length >= USERNAME_MIN_LENGTH && value.length <= USERNAME_MAX_LENGTH
}

/** 手机号校验错误信息 */
export function phoneErrorHint(value: string): string {
  if (!value) return '请输入手机号'
  if (!isPhone(value)) return '手机号格式不正确'
  return ''
}

/** 密码校验错误信息 */
export function passwordErrorHint(value: string): string {
  if (!value) return '请输入密码'
  if (value.length < PASSWORD_MIN_LENGTH) return `密码至少 ${PASSWORD_MIN_LENGTH} 个字符`
  return ''
}
