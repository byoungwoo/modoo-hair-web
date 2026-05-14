import { Link } from 'react-router-dom'

const genderCards = [
  {
    gender: 'MALE',
    label: 'For Men',
    title: '남자 스타일\n피드 보기',
    copy: '투블럭 펌, 리젠트 펌처럼 지금 바로 찾고 싶은 남성 스타일 중심으로 시작합니다.',
    className: 'gender-card gender-card--male',
  },
  {
    gender: 'FEMALE',
    label: 'For Women',
    title: '여자 스타일\n피드 보기',
    copy: '히피펌, 레이어드 컷처럼 저장보다 발견이 먼저인 스타일 피드로 바로 들어갑니다.',
    className: 'gender-card gender-card--female',
  },
] as const

export function GenderSelectPage() {
  return (
    <div className="app-shell">
      <main className="page">
        <section className="hero-panel">
          <span className="hero-kicker">Modoo Hair Phase 1</span>
          <h1 className="hero-title">스타일을 찾으면, 디자이너가 따라온다</h1>
          <p className="hero-copy">
            가입 없이 바로 들어가서, 먼저 원하는 분위기를 고르고, 다음 단계에서 내 근처 디자이너로
            이동하는 흐름입니다.
          </p>
        </section>

        <section className="section-head">
          <div>
            <h2 className="section-title">어떤 스타일 피드부터 볼까요?</h2>
            <p className="section-copy">Phase 1에서는 성별 선택 후 mock 피드 화면으로 이동합니다.</p>
          </div>
        </section>

        <section className="gender-grid" aria-label="성별 선택">
          {genderCards.map((card) => (
            <Link
              key={card.gender}
              className={card.className}
              to={`/styles?gender=${card.gender}`}
            >
              <span className="gender-card__label">{card.label}</span>
              <h3 className="gender-card__title">
                {card.title.split('\n').map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </h3>
              <p className="gender-card__copy">{card.copy}</p>
              <span className="gender-card__badge">{card.gender === 'MALE' ? '남자 피드' : '여자 피드'} 시작</span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  )
}
