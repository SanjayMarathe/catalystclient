import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, TrendingUp, TrendingDown, Minus, Sparkles, Image as ImageIcon, Share2, Bookmark } from 'lucide-react';
import { mockNewsEvents } from '../data/mockNews';
import Timer from '../components/Timer';

const News = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [imageLoading, setImageLoading] = useState(true);
  const [images, setImages] = useState([]);

  const news = mockNewsEvents.find(n => n.id === parseInt(id));

  // Generate mock images (simulating Nano Banana)
  useEffect(() => {
    setImageLoading(true);

    // Simulate image generation delay
    const timer = setTimeout(() => {
      // Mock generated image placeholders
      setImages([
        {
          id: 1,
          description: 'AI-generated visualization of market trends',
          gradient: 'from-blue-600 to-purple-600'
        },
        {
          id: 2,
          description: 'Infographic showing affected sectors',
          gradient: 'from-green-600 to-teal-600'
        }
      ]);
      setImageLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [id]);

  if (!news) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Article not found</h1>
          <button
            onClick={() => navigate('/trading')}
            className="px-6 py-3 bg-primary-600 text-white rounded-xl"
          >
            Back to Trading
          </button>
        </div>
      </div>
    );
  }

  const sentimentConfig = {
    bullish: { icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/20', label: 'Bullish' },
    bearish: { icon: TrendingDown, color: 'text-red-400', bg: 'bg-red-500/20', label: 'Bearish' },
    mixed: { icon: Minus, color: 'text-yellow-400', bg: 'bg-yellow-500/20', label: 'Mixed' },
  };

  const sentiment = sentimentConfig[news.sentiment];
  const SentimentIcon = sentiment.icon;

  const timeAgo = (timestamp) => {
    const minutes = Math.floor((Date.now() - new Date(timestamp)) / 60000);
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hours ago`;
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/trading')}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Back to Trading</span>
            </button>
            <div className="flex items-center gap-4">
              <Timer duration={600} label="Reading time" />
              <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                  <Bookmark className="w-5 h-5 text-slate-400" />
                </button>
                <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                  <Share2 className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center gap-2 text-primary-400">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">AI Generated Article</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{timeAgo(news.timestamp)}</span>
          </div>
          <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${sentiment.bg}`}>
            <SentimentIcon className={`w-4 h-4 ${sentiment.color}`} />
            <span className={`text-sm font-medium ${sentiment.color}`}>{sentiment.label}</span>
          </div>
          <span className={`px-3 py-1 rounded text-sm font-medium border ${
            news.impactLevel === 'high'
              ? 'bg-red-500/20 text-red-400 border-red-500/30'
              : news.impactLevel === 'medium'
              ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
              : 'bg-slate-500/20 text-slate-400 border-slate-500/30'
          }`}>
            {news.impactLevel.charAt(0).toUpperCase() + news.impactLevel.slice(1)} Impact
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
          {news.headline}
        </h1>

        {/* Affected Stocks */}
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="text-sm text-slate-400 mr-2">Affected stocks:</span>
          {news.affectedStocks.map(ticker => (
            <span
              key={ticker}
              className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg text-sm font-medium text-white hover:border-primary-500 cursor-pointer transition-colors"
            >
              ${ticker}
            </span>
          ))}
        </div>

        {/* Hero Image (AI Generated) */}
        <div className="mb-8">
          {imageLoading ? (
            <div className="aspect-video bg-slate-800 rounded-2xl loading-shimmer flex items-center justify-center">
              <div className="text-center">
                <ImageIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-400 text-sm">Nano Banana is generating images...</p>
              </div>
            </div>
          ) : (
            <div className={`aspect-video bg-gradient-to-br ${images[0]?.gradient} rounded-2xl flex items-center justify-center relative overflow-hidden`}>
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative z-10 text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🍌</span>
                </div>
                <p className="text-white/80 text-sm">AI-Generated Visualization</p>
                <p className="text-white font-medium">{images[0]?.description}</p>
              </div>
              <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-xs text-white/70">Generated by Nano Banana</span>
                <span className="text-sm">🍌</span>
              </div>
            </div>
          )}
        </div>

        {/* Article Text */}
        <article className="prose prose-invert prose-lg max-w-none">
          {news.article.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-slate-300 leading-relaxed mb-6">
              {paragraph}
            </p>
          ))}
        </article>

        {/* Second Image */}
        {!imageLoading && images[1] && (
          <div className="my-8">
            <div className={`aspect-[2/1] bg-gradient-to-br ${images[1].gradient} rounded-2xl flex items-center justify-center relative overflow-hidden`}>
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative z-10 text-center p-8">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📊</span>
                </div>
                <p className="text-white font-medium">{images[1].description}</p>
              </div>
              <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-xs text-white/70">Generated by Nano Banana</span>
                <span className="text-sm">🍌</span>
              </div>
            </div>
          </div>
        )}

        {/* Related Actions */}
        <div className="mt-12 pt-8 border-t border-slate-700/50">
          <h3 className="text-xl font-bold text-white mb-4">What's Next?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/trading')}
              className="flex items-center justify-center gap-3 p-4 bg-primary-600 hover:bg-primary-500 rounded-xl text-white font-medium transition-colors"
            >
              <TrendingUp size={20} />
              Trade Affected Stocks
            </button>
            <button
              onClick={() => navigate('/trading')}
              className="flex items-center justify-center gap-3 p-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-white font-medium transition-colors"
            >
              <Sparkles size={20} />
              View More AI News
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default News;
