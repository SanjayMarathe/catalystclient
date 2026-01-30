import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ArrowLeft, Sparkles, TrendingUp, TrendingDown, Lightbulb, RefreshCw } from 'lucide-react';
import { mockStocks } from '../data/mockStocks';
import { mockNewsEvents, catInsights } from '../data/mockNews';
import StockCard from '../components/StockCard';
import NewsCard from '../components/NewsCard';
import CatMascot from '../components/CatMascot';
import Timer from '../components/Timer';

const Trading = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, gainers, losers
  const [newsLoading, setNewsLoading] = useState([false, false, false, false, false]);
  const [showAiInsight, setShowAiInsight] = useState(null);
  const [priceActionTriggered, setPriceActionTriggered] = useState({});

  // Simulate news loading
  useEffect(() => {
    const loadNews = async () => {
      for (let i = 0; i < 5; i++) {
        setNewsLoading(prev => {
          const updated = [...prev];
          updated[i] = true;
          return updated;
        });
        await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
        setNewsLoading(prev => {
          const updated = [...prev];
          updated[i] = false;
          return updated;
        });
      }
    };
    loadNews();
  }, []);

  // Simulate price action triggers
  useEffect(() => {
    const triggers = {};
    mockNewsEvents.forEach((news, idx) => {
      setTimeout(() => {
        setPriceActionTriggered(prev => ({ ...prev, [news.id]: true }));
      }, 5000 + idx * 3000);
    });
  }, []);

  const filteredStocks = mockStocks.filter(stock => {
    const matchesSearch = stock.ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         stock.name.toLowerCase().includes(searchTerm.toLowerCase());

    if (filter === 'gainers') return matchesSearch && stock.change > 0;
    if (filter === 'losers') return matchesSearch && stock.change < 0;
    return matchesSearch;
  });

  const getAiInsightForNews = (news) => {
    const insights = {
      bullish: `The positive sentiment from "${news.headline.slice(0, 40)}..." is correlating with a ${(Math.random() * 3 + 1).toFixed(1)}% uptick in affected stocks. Momentum indicators suggest continued buying pressure.`,
      bearish: `The negative news regarding "${news.headline.slice(0, 40)}..." has triggered selling pressure, with affected stocks down ${(Math.random() * 2 + 0.5).toFixed(1)}%. Volume is ${Math.floor(Math.random() * 50 + 150)}% above average.`,
      mixed: `Mixed signals from "${news.headline.slice(0, 40)}..." are causing volatility. Some affected stocks are up while others are down. Consider waiting for clearer direction.`,
    };
    return insights[news.sentiment];
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-white">Trading Floor</h1>
              <p className="text-slate-400">Real-time market data and AI-powered news</p>
            </div>
          </div>
          <Timer duration={600} label="Session time" />
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search stocks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-primary-500"
            />
          </div>
          <div className="flex gap-2">
            {[
              { key: 'all', label: 'All', icon: Filter },
              { key: 'gainers', label: 'Gainers', icon: TrendingUp },
              { key: 'losers', label: 'Losers', icon: TrendingDown },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-colors ${
                  filter === key
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Stocks Grid */}
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Top 50 Stocks</h2>
            <span className="text-sm text-slate-400">{filteredStocks.length} stocks</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[800px] overflow-y-auto pr-2">
            {filteredStocks.map(stock => (
              <StockCard key={stock.ticker} stock={stock} />
            ))}
          </div>
        </div>

        {/* AI News Section */}
        <div className="xl:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary-400" />
              <h2 className="text-xl font-bold text-white">AI News Feed</h2>
            </div>
            <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
              <RefreshCw className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          <div className="space-y-4">
            {mockNewsEvents.map((news, index) => (
              <div key={news.id} className="relative">
                <NewsCard news={news} isLoading={newsLoading[index]} />

                {/* AI Insight Button */}
                {priceActionTriggered[news.id] && !newsLoading[index] && (
                  <div className="mt-2">
                    {showAiInsight === news.id ? (
                      <div className="bg-gradient-to-r from-primary-900/50 to-purple-900/50 rounded-xl p-4 border border-primary-500/30 animate-in fade-in slide-in-from-top-2">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary-500/30 flex items-center justify-center flex-shrink-0">
                            <Lightbulb className="w-4 h-4 text-primary-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-primary-400 mb-1">AI Insight</p>
                            <p className="text-sm text-slate-300">{getAiInsightForNews(news)}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setShowAiInsight(null)}
                          className="mt-3 text-xs text-slate-400 hover:text-white"
                        >
                          Hide insight
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowAiInsight(news.id)}
                        className="w-full flex items-center justify-center gap-2 py-2 bg-primary-600/20 hover:bg-primary-600/30 border border-primary-500/30 rounded-lg text-primary-400 text-sm font-medium transition-colors pulse-green"
                      >
                        <Lightbulb size={14} />
                        View AI Correlation Insight
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cat Mascot */}
      <CatMascot insights={catInsights} />
    </div>
  );
};

export default Trading;
