import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getStyleFeed, type StyleFeedItem } from '../api/styleApi'
import { StyleCard } from '../components/StyleCard'

const tags = [
  { label: '전체', value: '' },
  { label: '#투블럭', value: 'two-block' },
  { label: '#가일컷', value: 'gailcut' },
  { label: '#리프컷', value: 'leafcut' },
  { label: '#직모', value: '직모' },
]

export function StyleFeedPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTag = searchParams.get('tag') ?? ''

  const [items, setItems] = useState<StyleFeedItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    setIsLoading(true)
    setError(null)

    void getStyleFeed(activeTag)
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
  }, [activeTag])

  const selectTag = (tag: string) => {
    if (tag) {
      setSearchParams({ tag })
      return
    }

    setSearchParams({})
  }

  return (
    <div className="app-shell">
      <main className="page">
        <header className="feed-header">
          <div>
            <p className="feed-header__eyebrow">Modoo Hair</p>
            <h1 className="feed-header__title">스타일 피드</h1>
          </div>
          <span className="feed-header__badge">남성 스타일 MVP</span>
        </header>

        <div className="tag-strip" role="tablist" aria-label="스타일 태그 필터">
          {tags.map((tag) => (
            <button
              key={tag.label}
              type="button"
              className={`tag-chip${activeTag === tag.value ? ' is-active' : ''}`}
              onClick={() => selectTag(tag.value)}
            >
              {tag.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <section className="status-panel">
            <h2 className="status-panel__title">불러오는 중</h2>
            <p className="status-panel__copy">스타일을 가져오고 있습니다.</p>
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
            {items.length === 0 ? (
              <div className="empty-panel">
                <h2>표시할 스타일이 없습니다</h2>
                <button type="button" className="text-button" onClick={() => selectTag('')}>
                  전체 보기
                </button>
              </div>
            ) : null}
          </section>
        ) : null}
      </main>
    </div>
  )
}
