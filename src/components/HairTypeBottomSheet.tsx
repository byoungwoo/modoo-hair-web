import type { HairType } from '../api/designerApi'

type HairTypeOption = {
  value: HairType
  label: string
  description: string
}

const hairTypeOptions: HairTypeOption[] = [
  {
    value: 'STRAIGHT',
    label: '직모',
    description: '물에 젖어도 자연스럽게 펴져요',
  },
  {
    value: 'WAVY',
    label: '반곱슬',
    description: '습도에 따라 약간 부스스해져요',
  },
  {
    value: 'CURLY',
    label: '곱슬',
    description: '뚜렷한 웨이브, 볼륨감 있어요',
  },
  {
    value: 'UNKNOWN',
    label: '잘 모르겠어요',
    description: '시술 경험 많은 디자이너 순으로 볼게요',
  },
]

const confirmMessages: Record<HairType, string> = {
  STRAIGHT: '직모 고객이 만족한 디자이너 순으로 보여드릴게요.',
  WAVY: '반곱슬 고객이 만족한 디자이너 순으로 보여드릴게요.',
  CURLY: '곱슬 고객이 만족한 디자이너 순으로 보여드릴게요.',
  UNKNOWN: '이 스타일 시술 경험 많은 디자이너 순으로 보여드릴게요.',
}

type HairTypeBottomSheetProps = {
  selectedHairType: HairType | null
  onClose: () => void
  onSelect: (hairType: HairType) => void
}

export function HairTypeBottomSheet({ selectedHairType, onClose, onSelect }: HairTypeBottomSheetProps) {
  return (
    <div className="sheet-overlay" role="presentation" onClick={onClose}>
      <section
        className="hair-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hair-sheet-title"
        onClick={(event) => event.stopPropagation()}
      >
        {selectedHairType ? (
          <div className="hair-confirm">
            <div className="hair-confirm__mark">✓</div>
            <h2 id="hair-sheet-title">{getHairTypeLabel(selectedHairType)} 선택됨</h2>
            <p>{confirmMessages[selectedHairType]}</p>
          </div>
        ) : (
          <>
            <header className="hair-sheet__header">
              <h2 id="hair-sheet-title">내 머리카락은 어떤 편인가요?</h2>
              <button type="button" className="sheet-close" onClick={onClose} aria-label="닫기">
                ×
              </button>
            </header>

            <div className="hair-options">
              {hairTypeOptions.slice(0, 3).map((option) => (
                <button key={option.value} type="button" className="hair-option" onClick={() => onSelect(option.value)}>
                  <span className="hair-option__label">{option.label}</span>
                  <span className="hair-option__description">{option.description}</span>
                </button>
              ))}
            </div>

            <div className="hair-sheet__divider" />

            <button type="button" className="hair-option hair-option--unknown" onClick={() => onSelect('UNKNOWN')}>
              <span className="hair-option__label">잘 모르겠어요</span>
              <span className="hair-option__description">시술 경험 많은 디자이너 순으로 볼게요</span>
            </button>
          </>
        )}
      </section>
    </div>
  )
}

function getHairTypeLabel(hairType: HairType) {
  return hairTypeOptions.find((option) => option.value === hairType)?.label ?? '모질'
}
