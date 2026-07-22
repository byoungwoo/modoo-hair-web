import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/v1',
  timeout: 60_000,
})

export function getRequestErrorMessage(error: unknown, fallbackMessage: string) {
  if (axios.isAxiosError(error) && error.code === 'ECONNABORTED') {
    return '연결 시간이 초과되었습니다. 다시 시도해 주세요.'
  }

  return fallbackMessage
}
