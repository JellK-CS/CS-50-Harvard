import { ContractAnalysis } from '../types/contract';
import { SectionCard } from './SectionCard';
import { RotateCcw, AlertTriangle, CheckCircle, HelpCircle } from 'lucide-react';

const CONTRACT_TYPE_ICONS: Record<string, string> = {
  rental: '🏠',
  employment: '💼',
  living: '🏡',
  other: '📄'
};

const CONTRACT_TYPE_LABELS: Record<string, string> = {
  rental: 'Rental Contract',
  employment: 'Work / Employment Contract',
  living: 'Living Agreement',
  other: 'Legal Contract'
};

interface ContractResultsProps {
  analysis: ContractAnalysis;
  onReset: () => void;
}

export function ContractResults({ analysis, onReset }: ContractResultsProps) {
  const icon = CONTRACT_TYPE_ICONS[analysis.contractType] ?? '📄';
  const label = CONTRACT_TYPE_LABELS[analysis.contractType] ?? 'Contract';

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4 text-4xl">
          {icon}
        </div>
        <div className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-1">{label}</div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">{analysis.contractTitle}</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed bg-blue-50 rounded-xl p-4 border border-blue-100">
          {analysis.summary}
        </p>
      </div>

      {/* Warnings block */}
      {analysis.warnings.length > 0 && (
        <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h2 className="text-lg font-bold text-red-800">Things to Watch Out For</h2>
          </div>
          <div className="space-y-3">
            {analysis.warnings.map((warning, i) => (
              <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-3 border border-red-100">
                <span className="text-2xl flex-shrink-0">{warning.icon}</span>
                <p className="text-gray-800 text-base leading-relaxed">{warning.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main sections */}
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span>📋</span> What This Contract Says
      </h2>
      <div className="space-y-4 mb-8">
        {analysis.sections.map((section) => (
          <SectionCard key={section.id} section={section} />
        ))}
      </div>

      {/* Good things */}
      {analysis.goodThings.length > 0 && (
        <div className="mb-6 bg-green-50 border-2 border-green-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <h2 className="text-lg font-bold text-green-800">Good Things About This Contract</h2>
          </div>
          <ul className="space-y-2">
            {analysis.goodThings.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-green-500 font-bold flex-shrink-0 mt-0.5">✓</span>
                <span className="text-gray-700 text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Questions to ask */}
      {analysis.thingsToAsk.length > 0 && (
        <div className="mb-8 bg-purple-50 border-2 border-purple-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="w-6 h-6 text-purple-600" />
            <h2 className="text-lg font-bold text-purple-800">Questions to Ask Before You Sign</h2>
          </div>
          <ul className="space-y-3">
            {analysis.thingsToAsk.map((question, i) => (
              <li key={i} className="flex items-start gap-3 bg-white rounded-xl p-3 border border-purple-100">
                <span className="text-purple-500 font-bold flex-shrink-0 text-lg">?</span>
                <span className="text-gray-700 text-base leading-relaxed">{question}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Reset button */}
      <div className="text-center pb-8">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 rounded-xl text-gray-600 font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all"
        >
          <RotateCcw className="w-5 h-5" />
          Analyze Another Contract
        </button>
      </div>
    </div>
  );
}
