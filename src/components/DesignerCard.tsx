import { Link } from 'react-router-dom'
import type { MatchedDesigner } from '../api/designerApi'

type DesignerCardProps = {
  designer: MatchedDesigner
  to: string
}

export function DesignerCard({ designer, to }: DesignerCardProps) {
  return (
    <Link className="designer-card" to={to} aria-label={`${designer.name} 디자이너 상세 보기`}>
      <div className="designer-card__image" />
      <div className="designer-card__body">
        <div>
          <h3 className="designer-card__name">{designer.name} 디자이너</h3>
          <p className="designer-card__shop">
            {designer.shopName} · {designer.area}
          </p>
        </div>
        <p className="designer-card__stats">
          시술 {designer.styleCount}회 | 재방문율 {designer.revisitRate}%
        </p>
        {designer.hairTypeCustomerCount > 0 ? (
          <p className="designer-card__reason">
            {designer.matchReason} · 고객 {designer.hairTypeCustomerCount}명
          </p>
        ) : (
          <p className="designer-card__reason">{designer.matchReason}</p>
        )}
        <p className="designer-card__price">
          {designer.priceFrom != null ? `예상 ${designer.priceFrom.toLocaleString()}원~` : '가격 문의'}
        </p>
      </div>
    </Link>
  )
}
