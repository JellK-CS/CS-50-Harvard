import { ContractSection } from '../types/contract';

const CATEGORY_STYLES: Record<string, { bg: string; border: string; badge: string; badgeText: string; label: string }> = {
  money: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    badge: 'bg-green-100',
    badgeText: 'text-green-700',
    label: 'Money'
  },
  dates: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100',
    badgeText: 'text-blue-700',
    label: 'Dates & Time'
  },
  rules: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    badge: 'bg-yellow-100',
    badgeText: 'text-yellow-700',
    label: 'Rules'
  },
  rights: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    badge: 'bg-purple-100',
    badgeText: 'text-purple-700',
    label: 'Your Rights'
  },
  warnings: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-100',
    badgeText: 'text-red-700',
    label: 'Warning'
  },
  people: {
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    badge: 'bg-indigo-100',
    badgeText: 'text-indigo-700',
    label: 'People'
  },
  end: {
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    badge: 'bg-gray-100',
    badgeText: 'text-gray-700',
    label: 'Ending the Contract'
  }
};

const IMPORTANCE_DOT: Record<string, string> = {
  high: 'bg-red-500',
  medium: 'bg-yellow-500',
  low: 'bg-gray-300'
};

interface SectionCardProps {
  section: ContractSection;
}

export function SectionCard({ section }: SectionCardProps) {
  const style = CATEGORY_STYLES[section.category] ?? CATEGORY_STYLES.rules;

  return (
    <div className={`rounded-2xl border-2 p-6 ${style.bg} ${style.border} ${section.isWarning ? 'ring-2 ring-red-300' : ''}`}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-14 h-14 bg-white rounded-xl flex items-center justify-center text-3xl shadow-sm border border-white">
          {section.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${style.badge} ${style.badgeText}`}>
              {style.label}
            </span>
            {section.isWarning && (
              <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-100 text-red-700">
                ⚠️ Watch Out
              </span>
            )}
            <div className="flex items-center gap-1 ml-auto">
              <div className={`w-2 h-2 rounded-full ${IMPORTANCE_DOT[section.importance]}`} />
              <span className="text-xs text-gray-500 capitalize">{section.importance} priority</span>
            </div>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-2">{section.title}</h3>
          <p className="text-gray-700 text-base leading-relaxed mb-4">{section.simpleText}</p>

          {section.keyPoints.length > 0 && (
            <ul className="space-y-2">
              {section.keyPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-white border-2 border-current flex items-center justify-center text-xs font-bold mt-0.5" style={{ borderColor: 'currentColor' }}>
                    {i + 1}
                  </span>
                  <span className="text-gray-700 text-sm leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
