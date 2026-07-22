import { useEffect, useState } from 'react'

type LoadingStatusProps = {
  initialMessage: string
}

export function LoadingStatus({ initialMessage }: LoadingStatusProps) {
  const [isDelayed, setIsDelayed] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsDelayed(true), 5_000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section className="status-panel">
      <h2 className="status-panel__title">불러오는 중</h2>
      <p className="status-panel__copy">
        {isDelayed ? '서버 연결이 지연되고 있습니다. 잠시만 기다려 주세요.' : initialMessage}
      </p>
    </section>
  )
}

export function RetryButton() {
  return (
    <button type="button" className="text-button" onClick={() => window.location.reload()}>
      다시 시도
    </button>
  )
}
