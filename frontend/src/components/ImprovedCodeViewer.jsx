import React, { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import Editor from '@monaco-editor/react';

const ImprovedCodeViewer = ({ originalCode, improvedCode, language }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('improved');

  const handleCopy = () => {
    navigator.clipboard.writeText(improvedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const monacoLanguage = language?.toLowerCase().includes('python') ? 'python' 
    : language?.toLowerCase().includes('javascript') ? 'javascript'
    : language?.toLowerCase().includes('typescript') ? 'typescript'
    : language?.toLowerCase().includes('java') ? 'java'
    : language?.toLowerCase().includes('cpp') || language?.toLowerCase().includes('c++') ? 'cpp'
    : 'javascript';

  return (
    <div className="glass-panel rounded-xl overflow-hidden flex flex-col">
      <div className="bg-dark-surface border-b border-dark-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-accent" />
          <span className="text-sm font-medium">Optimized Version</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-dark-bg rounded-lg p-1 border border-dark-border">
            <button
              onClick={() => setActiveTab('original')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                activeTab === 'original' ? 'bg-dark-surface text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Original
            </button>
            <button
              onClick={() => setActiveTab('improved')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                activeTab === 'improved' ? 'bg-dark-surface text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Improved
            </button>
          </div>
          
          <button
            onClick={handleCopy}
            className="text-gray-400 hover:text-white transition-colors cursor-pointer"
            title="Copy to clipboard"
          >
            {copied ? <Check size={18} className="text-success" /> : <Copy size={18} />}
          </button>
        </div>
      </div>
      
      <div className="h-[400px] relative">
        <Editor
          height="100%"
          language={monacoLanguage}
          theme="vs-dark"
          value={activeTab === 'improved' ? improvedCode : originalCode}
          options={{
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            padding: { top: 16, bottom: 16 },
            scrollBeyondLastLine: false,
          }}
        />
      </div>
    </div>
  );
};

export default ImprovedCodeViewer;
