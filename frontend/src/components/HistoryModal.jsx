import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Clock, AlertCircle } from 'lucide-react';

const HistoryModal = ({ isOpen, onClose, onSelect }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      fetchHistory();
    }
  }, [isOpen]);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/history');
      setHistory(res.data);
      setError(null);
    } catch (err) {
      if (err.response?.status === 503) {
        setError('Database not connected. Please add MONGODB_URI in backend/.env');
      } else {
        setError('Failed to load history.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="glass-panel w-full max-w-2xl max-h-[80vh] rounded-2xl flex flex-col overflow-hidden">
        <div className="p-4 border-b border-dark-border flex justify-between items-center bg-dark-surface">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Clock size={20} className="text-accent" /> Analysis History
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-dark-border rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 overflow-y-auto custom-scrollbar flex-1 bg-dark-bg/50">
          {loading ? (
            <div className="text-center py-8 text-gray-400">Loading history...</div>
          ) : error ? (
            <div className="bg-danger/10 border border-danger/20 text-danger p-4 rounded-lg flex items-start gap-3">
              <AlertCircle size={20} className="mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-8 text-gray-400">No previous reviews found.</div>
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <div 
                  key={item._id} 
                  onClick={() => {
                    onSelect(item);
                    onClose();
                  }}
                  className="bg-dark-surface border border-dark-border p-4 rounded-xl hover:border-accent/50 cursor-pointer transition-colors"
                >
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex gap-2 items-center">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-dark-bg text-gray-300 border border-dark-border">
                        {item.language_detected}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-accent">Score: {item.confidence}%</span>
                  </div>
                  <p className="text-sm text-gray-200 line-clamp-2">{item.summary}</p>
                  <div className="mt-3 flex gap-4 text-xs text-gray-500">
                    <span>{item.issues?.length || 0} issues</span>
                    <span>{item.difficulty} level</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;
