import { useState, useCallback } from 'react';
import { ContractInput } from './components/ContractInput';
import { ContractResults } from './components/ContractResults';
import { LoadingState } from './components/LoadingState';
import { ContractAnalysis } from './types/contract';

type AppState = 'input' | 'loading' | 'results' | 'error';

export default function App() {
  const [state, setState] = useState<AppState>('input');
  const [analysis, setAnalysis] = useState<ContractAnalysis | null>(null);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleAnalyze = useCallback(async (contractText: string) => {
    setState('loading');
    setProgress(0);
    setError('');

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 8;
      });
    }, 800);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contractText }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({ error: 'Server error' }));
        throw new Error(err.error ?? 'Failed to analyze contract');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error('No response stream');

      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = JSON.parse(line.slice(6));

          if (data.type === 'delta') {
            accumulatedText += data.text;
          } else if (data.type === 'done') {
            clearInterval(progressInterval);
            setProgress(100);
            const parsed: ContractAnalysis = JSON.parse(accumulatedText);
            setAnalysis(parsed);
            setTimeout(() => setState('results'), 300);
          } else if (data.type === 'error') {
            throw new Error(data.message);
          }
        }
      }
    } catch (err) {
      clearInterval(progressInterval);
      const message = err instanceof Error ? err.message : 'Something went wrong';
      setError(message);
      setState('error');
    }
  }, []);

  const handleReset = () => {
    setState('input');
    setAnalysis(null);
    setError('');
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <span className="text-2xl">📋</span>
          <div>
            <h1 className="font-extrabold text-gray-900 text-lg leading-tight">Contract Helper</h1>
            <p className="text-xs text-gray-500 leading-tight">Legal contracts in simple words</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        {state === 'input' && (
          <ContractInput onSubmit={handleAnalyze} isLoading={false} />
        )}

        {state === 'loading' && (
          <LoadingState progress={progress} />
        )}

        {state === 'results' && analysis && (
          <ContractResults analysis={analysis} onReset={handleReset} />
        )}

        {state === 'error' && (
          <div className="max-w-2xl mx-auto text-center py-16">
            <div className="text-6xl mb-6">😔</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Something Went Wrong</h2>
            <p className="text-gray-600 mb-2 text-lg">{error}</p>
            <p className="text-gray-400 mb-8 text-sm">
              Make sure the ANTHROPIC_API_KEY environment variable is set on the server.
            </p>
            <button
              onClick={handleReset}
              className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all"
            >
              Try Again
            </button>
          </div>
        )}
      </main>

      <footer className="text-center py-6 text-sm text-gray-400 border-t border-gray-100 mt-8">
        Contract Helper · Powered by AI · For educational purposes only — not legal advice
      </footer>
    </div>
  );
}
