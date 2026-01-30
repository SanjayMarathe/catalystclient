import { useNavigate } from 'react-router-dom';
import { Clock, TrendingUp, TrendingDown, Minus, Sparkles, Loader2 } from 'lucide-react';

const NewsCard = ({ news, isLoading = false }) => {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-5 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <Loader2 className="w-4 h-4 animate-spin text-primary-400" />
          <span className="text-sm text-primary-400">Generating news...</span>
        </div>
        <div className="space-y-3">
          <div className="h-6 loading-shimmer rounded w-3/4"></div>
          <div className="h-4 loading-shimmer rounded w-full"></div>
          <div className="h-4 loading-shimmer rounded w-5/6"></div>
        </div>
        <div className="flex gap-2 mt-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-6 w-12 loading-shimmer rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  const sentimentIcon = {
    bullish: <TrendingUp className="w-4 h-4 text-green-400" />,
    bearish: <TrendingDown className="w-4 h-4 text-red-400" />,
    mixed: <Minus className="w-4 h-4 text-yellow-400" />,
  };

  const sentimentColor = {
    bullish: 'text-green-400 bg-green-500/20',
    bearish: 'text-red-400 bg-red-500/20',
    mixed: 'text-yellow-400 bg-yellow-500/20',
  };

  const impactBadge = {
    high: 'bg-red-500/20 text-red-400 border-red-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    low: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  };

  const timeAgo = (timestamp) => {
    const minutes = Math.floor((Date.now() - new Date(timestamp)) / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div
      onClick={() => navigate(`/news/${news.id}`)}
      className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-5 border border-slate-700/50 hover:border-primary-500/50 transition-all cursor-pointer group hover:shadow-lg hover:shadow-primary-500/10"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary-400" />
          <span className="text-xs text-primary-400 font-medium">AI Generated</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400 text-xs">
          <Clock className="w-3 h-3" />
          {timeAgo(news.timestamp)}
        </div>
      </div>

      <h3 className="font-semibold text-white mb-2 group-hover:text-primary-300 transition-colors line-clamp-2">
        {news.headline}
      </h3>

      <p className="text-sm text-slate-400 mb-4 line-clamp-2">
        {news.preview}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {news.affectedStocks.slice(0, 3).map(ticker => (
            <span
              key={ticker}
              className="px-2 py-1 bg-slate-700/50 rounded text-xs font-medium text-slate-300"
            >
              {ticker}
            </span>
          ))}
          {news.affectedStocks.length > 3 && (
            <span className="px-2 py-1 bg-slate-700/50 rounded text-xs text-slate-400">
              +{news.affectedStocks.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 ${sentimentColor[news.sentiment]}`}>
            {sentimentIcon[news.sentiment]}
            {news.sentiment}
          </span>
          <span className={`px-2 py-1 rounded text-xs border ${impactBadge[news.impactLevel]}`}>
            {news.impactLevel}
          </span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
