import axios from 'axios'

export type Gender = 'MALE' | 'FEMALE'

export type StyleFeedItem = {
  styleId: number
  styleName: string
  gender: Gender
  category: string
  imageUrl: string | null
  priceFrom: number
  designerCount: number
  portfolioCount: number
  popularArea: string
  tags: string[]
}

type ApiResponse<T> = {
  success: boolean
  data: T
  message: string
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/v1',
})

export async function getStyleFeed(gender?: Gender) {
  const response = await api.get<ApiResponse<StyleFeedItem[]>>('/styles/feed', {
    params: gender ? { gender } : undefined,
  })

  return response.data.data
}
