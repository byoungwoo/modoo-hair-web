import axios from 'axios'

export type HairType = 'STRAIGHT' | 'WAVY' | 'CURLY' | 'UNKNOWN'
export type Area = 'HONGDAE' | 'GANGNAM'

export type MatchedDesigner = {
  designerId: number
  name: string
  shopName: string
  area: string
  thumbnailUrl: string | null
  styleCount: number
  hairTypeCustomerCount: number
  revisitRate: number
  priceFrom: number | null
  matchReason: string
}

export type MatchedDesignerList = {
  title: string
  designers: MatchedDesigner[]
}

export type DesignerPortfolio = {
  portfolioId: number
  imageUrl: string | null
  hairType: HairType
}

export type DesignerDetail = {
  designerId: number
  name: string
  shopName: string
  address: string
  instagramUrl: string
  heroImageUrl: string | null
  styleName: string
  styleCount: number
  hairTypeLabel: string
  hairTypeCustomerCount: number
  revisitRate: number
  strengthStyles: string[]
  priceMin: number | null
  priceMax: number | null
  portfolios: DesignerPortfolio[]
}

type ApiResponse<T> = {
  success: boolean
  data: T
  message: string
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/v1',
})

export async function getMatchedDesigners(styleId: number, area: Area, hair: HairType) {
  const response = await api.get<ApiResponse<MatchedDesignerList>>(`/styles/${styleId}/designers`, {
    params: { area, hair },
  })

  return response.data.data
}

export async function getDesignerDetail(designerId: number, styleId: number, hair: HairType) {
  const response = await api.get<ApiResponse<DesignerDetail>>(`/designers/${designerId}`, {
    params: { styleId, hair },
  })

  return response.data.data
}
