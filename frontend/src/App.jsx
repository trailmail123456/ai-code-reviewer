import React, { useState } from 'react';
import axios from 'axios';
import { Code2, Wand2, Loader2, ServerCrash, Clock } from 'lucide-react';
import CodeEditor from './components/CodeEditor';
import AnalysisDashboard from './components/AnalysisDashboard';
import ImprovedCodeViewer from './components/ImprovedCodeViewer';
import ExplanationPanel from './components/ExplanationPanel';
import HistoryModal from './components/HistoryModal';

function App() {
  const [code, setCode] = useState('// Paste your code here...\nfunction hello() {\n  console.log("world")\n}');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    
    setIsAnalyzing(true);
    setError(null);
    try {
      const response = await axios.post('http://localhost:5000/api/analyze-code', { code });
      setAnalysis(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze code. Make sure the backend is running and Gemini API key is valid.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="glass-panel border-b border-dark-border px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-accent/20 p-2 rounded-lg text-accent">
            <Code2 size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">AI Code Reviewer</h1>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsHistoryOpen(true)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <Clock size={20} />
            <span className="text-sm font-medium">History</span>
          </button>
          
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-accent/20 cursor-pointer"
          >
            {isAnalyzing ? <Loader2 size={18} className="animate-spin" /> : <Wand2 size={18} />}
            {isAnalyzing ? 'Analyzing...' : 'Analyze Code'}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Editor */}
        <div className="flex flex-col gap-4">
          <div className="glass-panel rounded-xl overflow-hidden flex flex-col h-[calc(100vh-120px)]">
            <div className="bg-dark-surface border-b border-dark-border px-4 py-3 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-400">Source Code</span>
            </div>
            <div className="flex-1 relative">
              <CodeEditor code={code} onChange={setCode} />
            </div>
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col gap-6 h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar pr-2">
          {error && (
            <div className="glass-panel border-danger/50 bg-danger/10 text-danger p-4 rounded-xl flex items-start gap-3">
              <ServerCrash className="text-danger mt-0.5" size={20} />
              <p className="text-sm text-danger">{error}</p>
            </div>
          )}

          {!analysis && !isAnalyzing && !error && (
            <div className="glass-panel rounded-xl p-12 flex flex-col items-center justify-center text-center h-full border-dashed">
              <div className="bg-dark-surface p-4 rounded-full mb-4">
                <Wand2 size={32} className="text-gray-500" />
              </div>
              <h3 className="text-lg font-medium mb-2">Ready to Review</h3>
              <p className="text-gray-400 text-sm max-w-sm">
                Paste your code on the left and hit Analyze to get AI-powered feedback, bug detection, and optimization suggestions.
              </p>
            </div>
          )}

          {isAnalyzing && (
            <div className="glass-panel rounded-xl p-12 flex flex-col items-center justify-center text-center h-full">
              <Loader2 size={40} className="text-accent animate-spin mb-4" />
              <h3 className="text-lg font-medium mb-2">Analyzing your code...</h3>
              <p className="text-gray-400 text-sm">Our AI is reviewing for bugs, performance, and style.</p>
            </div>
          )}

          {analysis && !isAnalyzing && (
            <div className="space-y-6 pb-12">
              <AnalysisDashboard analysis={analysis} />
              <ImprovedCodeViewer originalCode={code} improvedCode={analysis.improved_code} language={analysis.language_detected} />
              <ExplanationPanel analysis={analysis} />
            </div>
          )}
        </div>
      </main>

      <HistoryModal 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        onSelect={(item) => {
          setCode(item.original_code);
          setAnalysis(item);
        }} 
      />
    </div>
  );
}

export default App;
