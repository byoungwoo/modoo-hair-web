import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getRequestErrorMessage } from '../api/client'
import { getDesignerDetail, type DesignerDetail, type HairType } from '../api/designerApi'
import { LoadingStatus, RetryButton } from '../components/RequestStatus'

export function DesignerDetailPage() {
  const { designerId } = useParams()
  const [searchParams] = useSearchParams()
  const parsedDesignerId = Number(designerId)
  const parsedStyleId = Number(searchParams.get('styleId') ?? '1')
  const activeHair = normalizeHairType(searchParams.get('hair'))

  const [designer, setDesigner] = useState<DesignerDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    if (!Number.isFinite(parsedDesignerId) || !Number.isFinite(parsedStyleId)) {
      setError('잘못된 디자이너 주소입니다.')
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)

    void getDesignerDetail(parsedDesignerId, parsedStyleId, activeHair)
      .then((response) => {
        if (!ignore) {
          setDesigner(response)
        }
      })
      .catch((requestError: unknown) => {
        if (!ignore) {
          setError(getRequestErrorMessage(requestError, '디자이너 상세를 불러오지 못했습니다.'))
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
  }, [activeHair, parsedDesignerId, parsedStyleId])

  if (isLoading) {
    return (
      <div className="app-shell">
        <main className="page designer-page">
          <LoadingStatus initialMessage="디자이너 정보를 가져오고 있습니다." />
        </main>
      </div>
    )
  }

  if (error || !designer) {
    return (
      <div className="app-shell">
        <main className="page designer-page">
          <Link className="back-link" to={`/styles/${parsedStyleId}/designers?hair=${activeHair}`}>
            ← 디자이너 목록
          </Link>
          <section className="status-panel status-panel--detail">
            <h1 className="status-panel__title">불러오지 못했습니다</h1>
            <p className="status-panel__copy">{error ?? '디자이너 정보를 찾을 수 없습니다.'}</p>
            <RetryButton />
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <main className="page designer-page">
        <Link className="back-link" to={`/styles/${parsedStyleId}/designers?hair=${activeHair}`}>
          ← 디자이너 목록
        </Link>

        <section className="designer-detail">
          <div className="designer-detail__hero">
            {designer.heroImageUrl ? (
              <img src={designer.heroImageUrl} alt={`${designer.name} 시술 사진`} className="designer-detail__hero-img" />
            ) : null}
          </div>

          <div className="designer-detail__body">
            <header className="designer-detail__header">
              <div>
                <p className="feed-header__eyebrow">{designer.styleName} 기준</p>
                <h1 className="detail-title">{designer.name} 디자이너</h1>
                <p className="designer-card__shop">
                  {designer.shopName} · {designer.address}
                </p>
              </div>
            </header>

            <section className="metric-strip" aria-label="디자이너 핵심 지표">
              <div>
                <strong>{designer.styleCount}회</strong>
                <span>{designer.styleName} 시술</span>
              </div>
              <div>
                <strong>{designer.hairTypeCustomerCount}명</strong>
                <span>{designer.hairTypeLabel} 고객</span>
              </div>
              <div>
                <strong>{designer.revisitRate}%</strong>
                <span>재방문율</span>
              </div>
            </section>

            <section className="related-section">
              <h2 className="related-section__title">강점 스타일</h2>
              <div className="style-card__tags">
                {designer.strengthStyles.map((style) => (
                  <span key={style} className="style-card__tag">
                    {style}
                  </span>
                ))}
              </div>
            </section>

            <section className="related-section">
              <h2 className="related-section__title">{designer.hairTypeLabel} 고객 시술 사례</h2>
              <div className="portfolio-grid">
                {designer.portfolios.map((portfolio) => (
                  <div key={portfolio.portfolioId} className="portfolio-tile">
                    {portfolio.imageUrl ? (
                      <img src={portfolio.imageUrl} alt="시술 사례" className="portfolio-tile__img" />
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section className="price-panel">
              <span>{designer.styleName} 기준</span>
              <strong>{formatPriceRange(designer.priceMin, designer.priceMax)}</strong>
            </section>

            <a className="primary-action primary-action--link" href={designer.instagramUrl} target="_blank" rel="noreferrer">
              인스타 보기
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

function formatPriceRange(priceMin: number | null, priceMax: number | null) {
  if (priceMin != null && priceMax != null) {
    return `${priceMin.toLocaleString()} ~ ${priceMax.toLocaleString()}원`
  }

  if (priceMin != null) {
    return `${priceMin.toLocaleString()}원~`
  }

  if (priceMax != null) {
    return `최대 ${priceMax.toLocaleString()}원`
  }

  return '가격 문의'
}

function normalizeHairType(value: string | null): HairType {
  if (value === 'STRAIGHT' || value === 'WAVY' || value === 'CURLY' || value === 'UNKNOWN') {
    return value
  }

  return 'UNKNOWN'
}
