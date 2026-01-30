import { TrendingUp, TrendingDown } from 'lucide-react';
import MiniChart from './MiniChart';

const StockCard = ({ stock }) => {
  const isPositive = stock.change >= 0;

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 hover:border-slate-600 transition-all hover:shadow-lg hover:shadow-primary-500/10 cursor-pointer group">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-lg text-white group-hover:text-primary-400 transition-colors">
            {stock.ticker}
          </h3>
          <p className="text-xs text-slate-400 truncate max-w-[120px]">
            {stock.name}
          </p>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
          isPositive
            ? 'bg-green-500/20 text-green-400'
            : 'bg-red-500/20 text-red-400'
        }`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
        </div>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <p className="text-2xl font-bold text-white">
            ${stock.price.toFixed(2)}
          </p>
          <p className={`text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}${stock.change.toFixed(2)}
          </p>
        </div>
        <MiniChart data={stock.priceHistory} isPositive={isPositive} />
      </div>
    </div>
  );
};

export default StockCard;
