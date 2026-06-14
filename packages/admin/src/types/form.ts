/** 表单字段校验规则 */
export interface FormRule {
  required?: boolean
  message?: string
  trigger?: 'blur' | 'change'
  min?: number
  max?: number
  pattern?: RegExp
  validator?: (rule: unknown, value: unknown, callback: (error?: Error) => void) => void
}

/** 表单 Schema 项 */
export interface FormSchemaItem {
  prop: string
  label: string
  type: 'input' | 'select' | 'date' | 'switch' | 'textarea' | 'number'
  placeholder?: string
  rules?: FormRule[]
  options?: { label: string; value: string | number }[]
  disabled?: boolean
  span?: number
}
