import type { StyleFeedItem } from '../api/styleApi'

type StyleCardProps = {
  item: StyleFeedItem
}

export function StyleCard({ item }: StyleCardProps) {
  return (
    <article className="style-card">
      <div className="style-card__image" data-category={item.category} />
      <div className="style-card__body">
        <div className="style-card__heading">
          <h3 className="style-card__title">{item.styleName}</h3>
          <div className="style-card__price">최저 {item.priceFrom.toLocaleString()}원~</div>
        </div>
        <p className="style-card__meta">
          {item.popularArea} 인기 · {item.designerCount}명 디자이너 · {item.portfolioCount}건 사례
        </p>
        <div className="style-card__tags">
          {item.tags.map((tag) => (
            <span key={tag} className="style-card__tag">
              {tag}
            </span>
          ))}
        </div>
        <button type="button" className="style-card__cta" disabled>
          내 근처에서 이거 잘하는 곳 보기
        </button>
      </div>
    </article>
  )
}
