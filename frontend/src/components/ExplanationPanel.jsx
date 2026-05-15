import React from 'react';
import { BookOpen, GraduationCap, Lightbulb } from 'lucide-react';

const ExplanationPanel = ({ analysis }) => {
  const { explanation, learning_topics } = analysis;

  return (
    <div className="glass-panel rounded-xl p-6 flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-dark-border pb-4">
        <GraduationCap size={20} className="text-accent" />
        <h2 className="text-xl font-bold">Learning & Explanation</h2>
      </div>

      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          <BookOpen size={16} /> How it works now
        </h3>
        <div className="bg-dark-surface border border-dark-border rounded-lg p-4 text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
          {explanation}
        </div>
      </div>

      {learning_topics && learning_topics.length > 0 && (
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
            <Lightbulb size={16} /> Topics to study
          </h3>
          <div className="flex flex-wrap gap-2">
            {learning_topics.map((topic, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1.5 bg-accent/10 border border-accent/20 text-accent rounded-lg text-sm font-medium flex items-center gap-1.5 hover:bg-accent/20 transition-colors cursor-default"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                {topic}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExplanationPanel;
