import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, BarChart3, Trophy, ArrowRight, Wallet, Target, Award } from 'lucide-react';
import { userStats, userMostTraded, mockStocks } from '../data/mockStocks';
import { catInsights } from '../data/mockNews';
import CatMascot from '../components/CatMascot';
import MiniChart from '../components/MiniChart';

const Dashboard = () => {
  const navigate = useNavigate();
  const [hasUserData, setHasUserData] = useState(true);

  // Redirect to trading if no user data
  useEffect(() => {
    if (!hasUserData) {
      navigate('/trading');
    }
  }, [hasUserData, navigate]);

  const getStockData = (ticker) => {
    return mockStocks.find(s => s.ticker === ticker);
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back! 👋
            </h1>
            <p className="text-slate-400">
              Here's your trading performance overview
            </p>
          </div>
          <button
            onClick={() => navigate('/trading')}
            className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-medium transition-colors shadow-lg shadow-primary-500/25"
          >
            Start Trading
            <ArrowRight size={18} />
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Profit */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
              <Wallet className="w-6 h-6 text-green-400" />
            </div>
            <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-medium">
              +12.4%
            </span>
          </div>
          <p className="text-slate-400 text-sm mb-1">Total Profit</p>
          <p className="text-3xl font-bold text-white">
            ${userStats.totalProfit.toLocaleString()}
          </p>
        </div>

        {/* Total Trades */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-primary-400" />
            </div>
          </div>
          <p className="text-slate-400 text-sm mb-1">Total Trades</p>
          <p className="text-3xl font-bold text-white">{userStats.totalTrades}</p>
        </div>

        {/* Win Rate */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <Target className="w-6 h-6 text-amber-400" />
            </div>
          </div>
          <p className="text-slate-400 text-sm mb-1">Win Rate</p>
          <p className="text-3xl font-bold text-white">{userStats.winRate}%</p>
        </div>

        {/* Best Trade */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-purple-400" />
            </div>
            <span className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs font-medium">
              {userStats.bestTrade.ticker}
            </span>
          </div>
          <p className="text-slate-400 text-sm mb-1">Best Trade</p>
          <p className="text-3xl font-bold text-green-400">
            +${userStats.bestTrade.profit.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Most Traded Stocks */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Most Traded Stocks</h2>
              <p className="text-sm text-slate-400">Your top performing positions</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/trading')}
            className="text-primary-400 hover:text-primary-300 text-sm font-medium flex items-center gap-1"
          >
            View all
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="space-y-4">
          {userMostTraded.map((item, index) => {
            const stockData = getStockData(item.ticker);
            if (!stockData) return null;

            return (
              <div
                key={item.ticker}
                className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-slate-600 flex items-center justify-center text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{item.ticker}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        stockData.change >= 0
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {stockData.change >= 0 ? '+' : ''}{stockData.changePercent.toFixed(2)}%
                      </span>
                    </div>
                    <p className="text-sm text-slate-400">{item.trades} trades · ${item.volume.toLocaleString()} volume</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <MiniChart
                    data={stockData.priceHistory}
                    isPositive={stockData.change >= 0}
                    animate={false}
                  />
                  <div className="text-right">
                    <p className="font-bold text-white">${stockData.price.toFixed(2)}</p>
                    <p className={`text-sm ${stockData.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {stockData.change >= 0 ? '+' : ''}${stockData.change.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-primary-600/20 to-primary-800/20 backdrop-blur-sm rounded-2xl p-6 border border-primary-500/30">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary-500/30 flex items-center justify-center">
              <Award className="w-6 h-6 text-primary-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">AI Trading Insights</h3>
              <p className="text-sm text-slate-400">Get personalized recommendations</p>
            </div>
          </div>
          <p className="text-slate-300 text-sm mb-4">
            Cat has analyzed your trading patterns and has some insights to share!
          </p>
          <button className="w-full py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-medium transition-colors">
            View Insights
          </button>
        </div>

        <div className="bg-gradient-to-br from-amber-600/20 to-orange-800/20 backdrop-blur-sm rounded-2xl p-6 border border-amber-500/30">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/30 flex items-center justify-center text-2xl">
              🐱
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Meet Cat</h3>
              <p className="text-sm text-slate-400">Your AI trading companion</p>
            </div>
          </div>
          <p className="text-slate-300 text-sm mb-4">
            Cat is always watching the markets and will alert you to important events!
          </p>
          <button className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-medium transition-colors">
            Chat with Cat
          </button>
        </div>
      </div>

      {/* Cat Mascot */}
      <CatMascot insights={catInsights} />
    </div>
  );
};

export default Dashboard;
