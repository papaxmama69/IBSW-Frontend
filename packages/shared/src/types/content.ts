/** 灵感内容视图对象 */
export interface ContentVO {
  id: number
  tenantId: number
  title: string
  coverImage: string
  contentText?: string
  images?: string
  goodsId?: number
  creatorName: string
  viewCount: number
  likeCount: number
  collectCount: number
  commentCount: number
  isLiked: boolean
  isCollected: boolean
  status: number
  createTime: string
}

/** 评论视图对象 */
export interface CommentVO {
  id: number
  contentId: number
  parentId: number
  replyToUserId: number | null
  replyToUserName: string | null
  userId: number
  userName: string
  commentText: string
  createTime: string
}

/** 评论请求 */
export interface CommentRequest {
  contentId: number
  parentId?: number
  replyToUserId?: number
  commentText: string
}

/** 内容查询参数 */
export interface ContentQueryParams {
  pageNum?: number
  pageSize?: number
  tenantId?: number
  status?: number
  keyword?: string
  sortBy?: 'newest' | 'hottest'
}
