import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getStyleFeed, type Gender, type StyleFeedItem } from '../api/styleApi'
import { StyleCard } from '../components/StyleCard'

const genders: Array<{ label: string; value: Gender }> = [
  { label: '남자', value: 'MALE' },
  { label: '여자', value: 'FEMALE' },
]

export function StyleFeedPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawGender = searchParams.get('gender')
  const activeGender: Gender = rawGender === 'FEMALE' ? 'FEMALE' : 'MALE'

  const [items, setItems] = useState<StyleFeedItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    setIsLoading(true)
    setError(null)

    void getStyleFeed(activeGender)
      .then((data) => {
        if (!ignore) {
          setItems(data)
        }
      })
      .catch(() => {
        if (!ignore) {
          setError('스타일 피드를 불러오지 못했습니다. 백엔드가 실행 중인지 확인해주세요.')
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsLoading(false)
        }
      })

    return () => {
      ignore = true
    }
  }, [activeGender])

  return (
    <div className="app-shell">
      <main className="page">
        <section className="hero-panel">
          <span className="hero-kicker">Style Feed</span>
          <h1 className="hero-title">{activeGender === 'MALE' ? '남자 스타일 피드' : '여자 스타일 피드'}</h1>
          <p className="hero-copy">
            마음에 드는 스타일을 먼저 보고, 다음 Phase에서 “내 근처에서 이거 잘하는 곳 보기”로 디자이너
            리스트에 연결합니다.
          </p>
        </section>

        <div className="feed-toolbar">
          <div className="gender-tabs" role="tablist" aria-label="스타일 성별 필터">
            {genders.map((gender) => (
              <button
                key={gender.value}
                type="button"
                className={`gender-tab${activeGender === gender.value ? ' is-active' : ''}`}
                onClick={() => setSearchParams({ gender: gender.value })}
              >
                {gender.label}
              </button>
            ))}
          </div>
          <Link className="ghost-link" to="/">
            성별 다시 선택하기
          </Link>
        </div>

        {isLoading ? (
          <section className="status-panel">
            <h2 className="status-panel__title">피드를 불러오는 중</h2>
            <p className="status-panel__copy">mock API에서 스타일 카드를 가져오고 있습니다.</p>
          </section>
        ) : null}

        {!isLoading && error ? (
          <section className="status-panel">
            <h2 className="status-panel__title">피드를 불러오지 못했습니다</h2>
            <p className="status-panel__copy">{error}</p>
          </section>
        ) : null}

        {!isLoading && !error ? (
          <section className="style-grid" aria-label="스타일 카드 목록">
            {items.map((item) => (
              <StyleCard key={item.styleId} item={item} />
            ))}
          </section>
        ) : null}
      </main>
    </div>
  )
}
