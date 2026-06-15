const STEPS = [
  { emoji: '📖', text: 'Reading your contract...' },
  { emoji: '🔍', text: 'Finding the important parts...' },
  { emoji: '✏️', text: 'Writing simple explanations...' },
  { emoji: '🎨', text: 'Creating your visual summary...' },
];

interface LoadingStateProps {
  progress: number;
}

export function LoadingState({ progress }: LoadingStateProps) {
  const stepIndex = Math.min(Math.floor((progress / 100) * STEPS.length), STEPS.length - 1);
  const currentStep = STEPS[stepIndex];

  return (
    <div className="max-w-2xl mx-auto text-center py-16">
      <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 rounded-full mb-6 animate-pulse">
        <span className="text-4xl">{currentStep.emoji}</span>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentStep.text}</h2>
      <p className="text-gray-500 mb-8">This may take up to 30 seconds for long contracts.</p>

      <div className="bg-gray-100 rounded-full h-3 max-w-md mx-auto overflow-hidden">
        <div
          className="h-full bg-blue-500 rounded-full transition-all duration-500"
          style={{ width: `${Math.max(5, progress)}%` }}
        />
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {STEPS.map((step, i) => (
          <div
            key={i}
            className={`text-2xl transition-all duration-300 ${
              i <= stepIndex ? 'opacity-100 scale-100' : 'opacity-30 scale-90'
            }`}
          >
            {step.emoji}
          </div>
        ))}
      </div>
    </div>
  );
}
