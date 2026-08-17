import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getRequestErrorMessage } from '../api/client'
import type { HairType } from '../api/designerApi'
import { getStyleDetail, type HairTypeFit, type StyleDetail } from '../api/styleApi'
import { HairTypeBottomSheet } from '../components/HairTypeBottomSheet'
import { LoadingStatus, RetryButton } from '../components/RequestStatus'

const hairTypeLabels: Array<{ key: keyof HairTypeFit; label: string }> = [
  { key: 'straight', label: '직모' },
  { key: 'wavy', label: '반곱슬' },
  { key: 'curly', label: '곱슬' },
]

const fitLabels: Record<string, string> = {
  GOOD: '좋음',
  OK: '가능',
  HARD: '주의',
}

const difficultyDots: Record<string, string> = {
  EASY: '●○○',
  NORMAL: '●●○',
  HARD: '●●●',
}

export function StyleDetailPage() {
  const { styleId } = useParams()
  const navigate = useNavigate()
  const parsedStyleId = Number(styleId)
  const [style, setStyle] = useState<StyleDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isHairSheetOpen, setIsHairSheetOpen] = useState(false)
  const [selectedHairType, setSelectedHairType] = useState<HairType | null>(null)

  useEffect(() => {
    let ignore = false

    if (!Number.isFinite(parsedStyleId)) {
      setError('잘못된 스타일 주소입니다.')
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)

    void getStyleDetail(parsedStyleId)
      .then((data) => {
        if (!ignore) {
          setStyle(data)
        }
      })
      .catch((requestError: unknown) => {
        if (!ignore) {
          setError(getRequestErrorMessage(requestError, '스타일 상세를 불러오지 못했습니다.'))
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
  }, [parsedStyleId])

  const openHairSheet = () => {
    setSelectedHairType(null)
    setIsHairSheetOpen(true)
  }

  const selectHairType = (hairType: HairType) => {
    setSelectedHairType(hairType)

    window.setTimeout(() => {
      navigate(`/styles/${parsedStyleId}/designers?area=HONGDAE&hair=${hairType}`)
    }, 1000)
  }

  if (isLoading) {
    return (
      <div className="app-shell">
        <main className="page">
          <LoadingStatus initialMessage="스타일 스펙을 가져오고 있습니다." />
        </main>
      </div>
    )
  }

  if (error || !style) {
    return (
      <div className="app-shell">
        <main className="page">
          <Link className="back-link" to="/">
            ← 피드
          </Link>
          <section className="status-panel status-panel--detail">
            <h1 className="status-panel__title">불러오지 못했습니다</h1>
            <p className="status-panel__copy">{error ?? '스타일 정보를 찾을 수 없습니다.'}</p>
            <RetryButton />
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <main className="page detail-page">
        <Link className="back-link" to="/">
          ← 피드
        </Link>

        <section className="style-detail">
          <div className="style-detail__hero">
            {style.imageUrl ? (
              <img src={style.imageUrl} alt={style.styleName} className="style-detail__hero-img" />
            ) : null}
            <span className={`difficulty-badge difficulty-badge--${style.difficulty.toLowerCase()}`}>
              {style.difficultyLabel}
            </span>
          </div>

          <div className="style-detail__body">
            <header className="detail-header">
              <div>
                <p className="feed-header__eyebrow">Style #{style.styleId}</p>
                <h1 className="detail-title">{style.styleName}</h1>
              </div>
              <div className="style-card__tags">
                {style.tags.map((tag) => (
                  <span key={tag} className="style-card__tag">
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            <section className="spec-panel" aria-label="스타일 스펙">
              <h2 className="spec-panel__title">이 스타일은?</h2>
              <dl className="spec-list">
                <div className="spec-row spec-row--hair">
                  <dt>추천 모질</dt>
                  <dd>
                    {hairTypeLabels.map((hairType) => (
                      <span
                        key={hairType.key}
                        className={`fit-pill fit-pill--${style.hairTypeFit[hairType.key].toLowerCase()}`}
                      >
                        {hairType.label} {fitLabels[style.hairTypeFit[hairType.key]] ?? style.hairTypeFit[hairType.key]}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="spec-row">
                  <dt>손질 난이도</dt>
                  <dd>
                    <span className="dot-rating">{difficultyDots[style.difficulty] ?? '●○○'}</span>
                    <span>{style.difficultyLabel}</span>
                  </dd>
                </div>
                <div className="spec-row">
                  <dt>아침 세팅</dt>
                  <dd>{style.morningMinutes}분</dd>
                </div>
                <div className="spec-row">
                  <dt>유지기간</dt>
                  <dd>{style.maintenanceWeeks}주</dd>
                </div>
                <div className="spec-row">
                  <dt>다운펌 추천</dt>
                  <dd>{style.permNeeded ? 'O' : 'X'}</dd>
                </div>
              </dl>
            </section>

            <button type="button" className="primary-action" onClick={openHairSheet}>
              이 스타일 디자이너 보기
            </button>

            <section className="related-section" aria-label="관련 스타일">
              <h2 className="related-section__title">더 찾아보기</h2>
              <div className="related-grid">
                {style.relatedStyles.map((relatedStyle) => (
                  <Link key={relatedStyle.styleId} className="related-card" to={`/styles/${relatedStyle.styleId}`}>
                    {relatedStyle.styleName}
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </section>
      </main>
      {isHairSheetOpen ? (
        <HairTypeBottomSheet
          selectedHairType={selectedHairType}
          onClose={() => setIsHairSheetOpen(false)}
          onSelect={selectHairType}
        />
      ) : null}
    </div>
  )
}
