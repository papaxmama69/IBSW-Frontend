/** 商品视图对象 */
export interface GoodsVO {
  id: number
  goodsName: string
  goodsDesc?: string
  mainImage: string
  images?: string
  priceMin: number
  priceMax: number
  categoryName: string
  totalStock: number
  saleCount: number
  specList?: GoodsSpecVO[]
  tenantId: number
  createTime: string
}

/** 商品规格视图对象 */
export interface GoodsSpecVO {
  id: number
  specName: string
  specValue: string
  price: number
  stock: number
  image: string
}

/** 商品分类节点 */
export interface CategoryNode {
  id: number
  name: string
  parentId: number
  sortOrder: number
  children: CategoryNode[]
}

/** 商品查询参数 */
export interface GoodsQueryParams {
  pageNum?: number
  pageSize?: number
  tenantId?: number
  categoryId?: number
  keyword?: string
  priceMin?: number
  priceMax?: number
  sortBy?: 'sale_count' | 'price' | 'create_time'
}
