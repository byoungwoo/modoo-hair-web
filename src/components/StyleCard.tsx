import { Link } from 'react-router-dom'
import type { StyleFeedItem } from '../api/styleApi'

type StyleCardProps = {
  item: StyleFeedItem
}

export function StyleCard({ item }: StyleCardProps) {
  return (
    <Link className="style-card" to={`/styles/${item.styleId}`} aria-label={`${item.styleName} 상세 보기`}>
      <div className="style-card__image" data-category={item.category}>
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.styleName} className="style-card__img" />
        ) : null}
        <span className={`difficulty-badge difficulty-badge--${item.difficulty.toLowerCase()}`}>
          {item.difficultyLabel}
        </span>
      </div>
      <div className="style-card__body">
        <div className="style-card__heading">
          <h3 className="style-card__title">{item.styleName}</h3>
          <div className="style-card__price">
            {item.priceFrom != null ? `최저 ${item.priceFrom.toLocaleString()}원~` : '가격 문의'}
          </div>
        </div>
        <div className="style-card__tags">
          {item.tags.map((tag) => (
            <span key={tag} className="style-card__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
