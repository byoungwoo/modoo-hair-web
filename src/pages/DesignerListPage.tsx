import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getRequestErrorMessage } from '../api/client'
import { getMatchedDesigners, type Area, type HairType, type MatchedDesignerList } from '../api/designerApi'
import { DesignerCard } from '../components/DesignerCard'
import { LoadingStatus, RetryButton } from '../components/RequestStatus'

const areas: Array<{ label: string; value: Area }> = [
  { label: '홍대', value: 'HONGDAE' },
  { label: '강남', value: 'GANGNAM' },
]

export function DesignerListPage() {
  const { styleId } = useParams()
  const parsedStyleId = Number(styleId)
  const [searchParams, setSearchParams] = useSearchParams()
  const activeHair = normalizeHairType(searchParams.get('hair'))
  const activeArea = normalizeArea(searchParams.get('area'))

  const [data, setData] = useState<MatchedDesignerList | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    if (!Number.isFinite(parsedStyleId)) {
      setError('잘못된 스타일 주소입니다.')
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)

    void getMatchedDesigners(parsedStyleId, activeArea, activeHair)
      .then((response) => {
        if (!ignore) {
          setData(response)
        }
      })
      .catch((requestError: unknown) => {
        if (!ignore) {
          setError(getRequestErrorMessage(requestError, '디자이너 목록을 불러오지 못했습니다.'))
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
  }, [activeArea, activeHair, parsedStyleId])

  const selectArea = (area: Area) => {
    setSearchParams({ area, hair: activeHair })
  }

  return (
    <div className="app-shell">
      <main className="page designer-page">
        <Link className="back-link" to={`/styles/${styleId}`}>
          ← 스타일
        </Link>

        <header className="designer-list-header">
          <p className="feed-header__eyebrow">Designers</p>
          <h1 className="designer-list-title">{data?.title ?? '디자이너를 찾는 중'}</h1>
        </header>

        <div className="area-tabs" role="tablist" aria-label="지역 선택">
          {areas.map((area) => (
            <button
              key={area.value}
              type="button"
              className={`tag-chip${activeArea === area.value ? ' is-active' : ''}`}
              onClick={() => selectArea(area.value)}
            >
              {area.label}
            </button>
          ))}
        </div>

        {isLoading ? <LoadingStatus initialMessage="선택한 조건에 맞는 디자이너를 찾고 있습니다." /> : null}

        {!isLoading && error ? (
          <section className="status-panel">
            <h2 className="status-panel__title">불러오지 못했습니다</h2>
            <p className="status-panel__copy">{error}</p>
            <RetryButton />
          </section>
        ) : null}

        {!isLoading && !error && data ? (
          data.designers.length > 0 ? (
            <section className="designer-list" aria-label="디자이너 목록">
              {data.designers.map((designer) => (
                <DesignerCard
                  key={designer.designerId}
                  designer={designer}
                  to={`/designers/${designer.designerId}?styleId=${parsedStyleId}&hair=${activeHair}`}
                />
              ))}
            </section>
          ) : (
            <section className="empty-panel">
              <h2>현재 선택한 지역에 디자이너가 없어요</h2>
              <button type="button" className="text-button" onClick={() => selectArea(activeArea === 'HONGDAE' ? 'GANGNAM' : 'HONGDAE')}>
                다른 지역 보기
              </button>
            </section>
          )
        ) : null}
      </main>
    </div>
  )
}

function normalizeHairType(value: string | null): HairType {
  if (value === 'STRAIGHT' || value === 'WAVY' || value === 'CURLY' || value === 'UNKNOWN') {
    return value
  }

  return 'UNKNOWN'
}

function normalizeArea(value: string | null): Area {
  return value === 'GANGNAM' ? 'GANGNAM' : 'HONGDAE'
}
