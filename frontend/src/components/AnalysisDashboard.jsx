import React from 'react';
import { ShieldAlert, Zap, AlertCircle, Code, CheckCircle2 } from 'lucide-react';

const getIconForType = (type) => {
  switch (type.toLowerCase()) {
    case 'security': return <ShieldAlert size={18} className="text-danger" />;
    case 'performance': return <Zap size={18} className="text-warning" />;
    case 'bug': return <AlertCircle size={18} className="text-danger" />;
    case 'style': return <Code size={18} className="text-accent" />;
    default: return <AlertCircle size={18} className="text-gray-400" />;
  }
};

const getDifficultyColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case 'beginner': return 'bg-success/20 text-success';
    case 'intermediate': return 'bg-warning/20 text-warning';
    case 'advanced': return 'bg-danger/20 text-danger';
    default: return 'bg-gray-500/20 text-gray-300';
  }
};

const AnalysisDashboard = ({ analysis }) => {
  const { language_detected, difficulty, summary, issues, confidence } = analysis;

  return (
    <div className="glass-panel rounded-xl p-6 flex flex-col gap-6">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dark-border pb-4">
        <div>
          <h2 className="text-xl font-bold mb-1">Analysis Overview</h2>
          <p className="text-sm text-gray-400">AI confidence score: {confidence}%</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-dark-surface border border-dark-border">
            {language_detected}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(difficulty)}`}>
            {difficulty} Level
          </span>
        </div>
      </div>

      {/* Summary */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Summary</h3>
        <p className="text-gray-200 text-sm leading-relaxed">{summary}</p>
      </div>

      {/* Issues List */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Detected Issues ({issues?.length || 0})
        </h3>
        
        {issues && issues.length > 0 ? (
          <div className="space-y-3">
            {issues.map((issue, idx) => (
              <div key={idx} className="bg-dark-surface border border-dark-border rounded-lg p-4 flex gap-3 items-start hover:border-dark-border/80 transition-colors">
                <div className="mt-0.5 bg-dark-bg p-1.5 rounded-md">
                  {getIconForType(issue.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm capitalize">{issue.type}</span>
                    {issue.line_hint && (
                      <span className="text-xs text-gray-500 font-mono bg-dark-bg px-2 py-0.5 rounded">
                        {issue.line_hint}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-300">{issue.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4 flex items-center gap-3 text-success">
            <CheckCircle2 size={20} />
            <span className="text-sm font-medium">No major issues detected! Great job.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisDashboard;
