import { api } from './client'

export type StyleFeedItem = {
  styleId: number
  styleName: string
  category: string
  imageUrl: string | null
  difficulty: 'EASY' | 'NORMAL' | 'HARD' | string
  difficultyLabel: string
  priceFrom: number | null
  tags: string[]
}

export type HairTypeFit = {
  straight: 'GOOD' | 'OK' | 'HARD' | string
  wavy: 'GOOD' | 'OK' | 'HARD' | string
  curly: 'GOOD' | 'OK' | 'HARD' | string
}

export type RelatedStyle = {
  styleId: number
  styleName: string
  imageUrl: string | null
}

export type StyleDetail = {
  styleId: number
  styleName: string
  imageUrl: string | null
  tags: string[]
  hairTypeFit: HairTypeFit
  difficulty: 'EASY' | 'NORMAL' | 'HARD' | string
  difficultyLabel: string
  morningMinutes: number
  maintenanceWeeks: number
  permNeeded: boolean
  relatedStyles: RelatedStyle[]
}

type ApiResponse<T> = {
  success: boolean
  data: T
  message: string
}

export async function getStyleFeed(tag?: string) {
  const response = await api.get<ApiResponse<StyleFeedItem[]>>('/styles/feed', {
    params: tag ? { tag } : undefined,
  })

  return response.data.data
}

export async function getStyleDetail(styleId: number) {
  const response = await api.get<ApiResponse<StyleDetail>>(`/styles/${styleId}`)

  return response.data.data
}
