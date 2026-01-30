import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

const CatMascot = ({ insights }) => {
  const [currentInsight, setCurrentInsight] = useState(0);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    if (!insights || insights.length === 0) return;

    const text = insights[currentInsight].message;
    setIsTyping(true);
    setDisplayedText('');

    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 30);

    return () => clearInterval(typingInterval);
  }, [currentInsight, insights]);

  useEffect(() => {
    if (!insights || insights.length === 0) return;
    if (isTyping) return;

    const rotationInterval = setInterval(() => {
      setCurrentInsight((prev) => (prev + 1) % insights.length);
    }, 8000);

    return () => clearInterval(rotationInterval);
  }, [insights, isTyping]);

  if (!insights || insights.length === 0) return null;

  const typeColors = {
    observation: 'border-blue-500/50 bg-blue-500/10',
    insight: 'border-purple-500/50 bg-purple-500/10',
    alert: 'border-red-500/50 bg-red-500/10',
    advice: 'border-green-500/50 bg-green-500/10',
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded ? (
        <div className={`bg-slate-800 rounded-2xl shadow-2xl border-2 ${typeColors[insights[currentInsight].type]} p-4 max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-300`}>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl float-animation">
                🐱
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-amber-400">Cat</span>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {displayedText}
                {isTyping && <span className="animate-pulse">|</span>}
              </p>
              {insights[currentInsight].relatedStock && (
                <span className="inline-block mt-2 px-2 py-1 bg-slate-700/50 rounded text-xs text-primary-400">
                  ${insights[currentInsight].relatedStock}
                </span>
              )}
            </div>
          </div>
          <div className="flex justify-center gap-1 mt-3">
            {insights.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentInsight(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === currentInsight ? 'bg-amber-400' : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsExpanded(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl shadow-lg hover:shadow-xl transition-shadow float-animation relative"
        >
          🐱
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
            <MessageCircle size={12} className="text-white" />
          </span>
        </button>
      )}
    </div>
  );
};

export default CatMascot;
