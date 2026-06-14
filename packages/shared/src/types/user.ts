/** 用户信息视图对象 */
export interface UserVO {
  id: number
  username: string
  nickname: string
  phone: string
  avatar: string
  gender: number
  status: number
  registerTime: string
  lastLoginTime: string
}

/** 修改个人信息请求 */
export interface UserUpdateRequest {
  id: number
  nickname?: string
  avatar?: string
  gender?: number
}
