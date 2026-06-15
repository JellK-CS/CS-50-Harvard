import { useState, useRef } from 'react';
import { FileText, Upload, ChevronRight } from 'lucide-react';

interface ContractInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

export function ContractInput({ onSubmit, isLoading }: ContractInputProps) {
  const [text, setText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (file: File) => {
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setText(content);
      };
      reader.readAsText(file);
    } else {
      alert('Please upload a .txt file. For PDFs, please copy and paste the text.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const handleSubmit = () => {
    if (text.trim().length >= 50) {
      onSubmit(text.trim());
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
          <FileText className="w-10 h-10 text-blue-600" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
          Understand Your Contract
        </h1>
        <p className="text-xl text-gray-600 max-w-xl mx-auto">
          Paste your contract below. We will explain it in simple words with pictures.
        </p>
      </div>

      <div
        className={`relative border-2 border-dashed rounded-2xl transition-all ${
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 bg-white hover:border-gray-400'
        }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <textarea
          className="w-full h-64 p-6 bg-transparent rounded-2xl resize-none focus:outline-none text-gray-800 placeholder-gray-400 text-lg"
          placeholder="Paste your contract text here...

Or drag and drop a .txt file onto this area."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isLoading}
        />
        {isDragging && (
          <div className="absolute inset-0 flex items-center justify-center bg-blue-50 bg-opacity-90 rounded-2xl">
            <div className="text-center">
              <Upload className="w-12 h-12 text-blue-500 mx-auto mb-2" />
              <p className="text-blue-600 font-semibold text-lg">Drop your file here</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="flex items-center gap-2 px-5 py-3 bg-white border-2 border-gray-200 rounded-xl text-gray-600 font-medium hover:border-gray-300 hover:bg-gray-50 transition-all disabled:opacity-50"
        >
          <Upload className="w-5 h-5" />
          Upload .txt file
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,text/plain"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileUpload(file);
          }}
        />

        <div className="flex-1 text-right">
          <span className="text-sm text-gray-400 mr-4">
            {text.length} characters
          </span>
        </div>

        <button
          onClick={handleSubmit}
          disabled={isLoading || text.trim().length < 50}
          className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 active:bg-blue-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed text-lg shadow-lg shadow-blue-200"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Reading...
            </>
          ) : (
            <>
              Explain This Contract
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 text-center">
        {[
          { emoji: '🏠', label: 'Rental Contracts' },
          { emoji: '💼', label: 'Work Contracts' },
          { emoji: '🏡', label: 'Living Agreements' },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-xl p-3 border border-gray-100">
            <div className="text-2xl mb-1">{item.emoji}</div>
            <div className="text-sm text-gray-500 font-medium">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
