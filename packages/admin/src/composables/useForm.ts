import { ref, reactive } from 'vue'
import type { FormInstance } from 'element-plus'

/**
 * 通用表单提交与校验逻辑
 * @param submitFn - 提交函数（接受表单数据，返回 Promise）
 */
export function useForm<T extends Record<string, unknown>>(submitFn: (data: T) => Promise<void>) {
  const submitting = ref(false)
  const formRef = ref<FormInstance>()
  const formData = reactive({} as T)
  const dialogVisible = ref(false)

  function open(data?: Partial<T>) {
    if (data) Object.assign(formData, data)
    else resetFields()
    dialogVisible.value = true
  }

  function close() {
    dialogVisible.value = false
  }

  function resetFields() {
    const raw = formData as Record<string, unknown>
    Object.keys(raw).forEach((k) => { delete raw[k] })
  }

  async function submit() {
    if (!formRef.value) return
    try {
      await formRef.value.validate()
    } catch {
      return
    }

    submitting.value = true
    try {
      await submitFn({ ...formData } as T)
      close()
    } finally {
      submitting.value = false
    }
  }

  return { submitting, formRef, formData, dialogVisible, open, close, submit }
}
