// Generate random price history for charts
const generatePriceHistory = (basePrice, volatility = 0.02, points = 20) => {
  const history = [];
  let price = basePrice;
  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.5) * 2 * volatility * price;
    price = Math.max(price + change, 1);
    history.push({
      time: i,
      price: parseFloat(price.toFixed(2))
    });
  }
  return history;
};

export const mockStocks = [
  { ticker: 'AAPL', name: 'Apple Inc.', price: 187.44, change: 2.34, changePercent: 1.26 },
  { ticker: 'MSFT', name: 'Microsoft Corp.', price: 415.32, change: -3.21, changePercent: -0.77 },
  { ticker: 'GOOGL', name: 'Alphabet Inc.', price: 141.80, change: 1.45, changePercent: 1.03 },
  { ticker: 'AMZN', name: 'Amazon.com Inc.', price: 178.25, change: 4.56, changePercent: 2.62 },
  { ticker: 'NVDA', name: 'NVIDIA Corp.', price: 721.33, change: 15.67, changePercent: 2.22 },
  { ticker: 'META', name: 'Meta Platforms', price: 484.10, change: -8.90, changePercent: -1.81 },
  { ticker: 'TSLA', name: 'Tesla Inc.', price: 248.50, change: 12.30, changePercent: 5.21 },
  { ticker: 'BRK.B', name: 'Berkshire Hathaway', price: 408.76, change: 1.23, changePercent: 0.30 },
  { ticker: 'JPM', name: 'JPMorgan Chase', price: 195.42, change: -2.15, changePercent: -1.09 },
  { ticker: 'V', name: 'Visa Inc.', price: 279.88, change: 3.45, changePercent: 1.25 },
  { ticker: 'JNJ', name: 'Johnson & Johnson', price: 156.32, change: -0.87, changePercent: -0.55 },
  { ticker: 'WMT', name: 'Walmart Inc.', price: 168.45, change: 2.10, changePercent: 1.26 },
  { ticker: 'PG', name: 'Procter & Gamble', price: 162.78, change: 0.56, changePercent: 0.35 },
  { ticker: 'MA', name: 'Mastercard Inc.', price: 458.90, change: 5.67, changePercent: 1.25 },
  { ticker: 'HD', name: 'Home Depot', price: 365.23, change: -4.32, changePercent: -1.17 },
  { ticker: 'CVX', name: 'Chevron Corp.', price: 152.67, change: 3.21, changePercent: 2.15 },
  { ticker: 'MRK', name: 'Merck & Co.', price: 128.45, change: 1.89, changePercent: 1.49 },
  { ticker: 'ABBV', name: 'AbbVie Inc.', price: 174.32, change: -1.23, changePercent: -0.70 },
  { ticker: 'PEP', name: 'PepsiCo Inc.', price: 172.56, change: 0.78, changePercent: 0.45 },
  { ticker: 'KO', name: 'Coca-Cola Co.', price: 60.23, change: 0.34, changePercent: 0.57 },
  { ticker: 'COST', name: 'Costco Wholesale', price: 728.90, change: 8.45, changePercent: 1.17 },
  { ticker: 'TMO', name: 'Thermo Fisher', price: 567.82, change: -6.78, changePercent: -1.18 },
  { ticker: 'AVGO', name: 'Broadcom Inc.', price: 1287.45, change: 23.56, changePercent: 1.86 },
  { ticker: 'ACN', name: 'Accenture plc', price: 378.90, change: 2.34, changePercent: 0.62 },
  { ticker: 'MCD', name: "McDonald's Corp.", price: 295.67, change: -1.45, changePercent: -0.49 },
  { ticker: 'CSCO', name: 'Cisco Systems', price: 50.23, change: 0.67, changePercent: 1.35 },
  { ticker: 'ABT', name: 'Abbott Labs', price: 113.45, change: 1.23, changePercent: 1.10 },
  { ticker: 'DHR', name: 'Danaher Corp.', price: 252.78, change: -3.45, changePercent: -1.35 },
  { ticker: 'LIN', name: 'Linde plc', price: 432.56, change: 4.56, changePercent: 1.07 },
  { ticker: 'CMCSA', name: 'Comcast Corp.', price: 43.78, change: 0.45, changePercent: 1.04 },
  { ticker: 'NKE', name: 'Nike Inc.', price: 98.45, change: -2.34, changePercent: -2.32 },
  { ticker: 'TXN', name: 'Texas Instruments', price: 172.34, change: 3.21, changePercent: 1.90 },
  { ticker: 'ADBE', name: 'Adobe Inc.', price: 578.90, change: 7.89, changePercent: 1.38 },
  { ticker: 'ORCL', name: 'Oracle Corp.', price: 123.45, change: 2.34, changePercent: 1.93 },
  { ticker: 'PM', name: 'Philip Morris', price: 94.56, change: 0.89, changePercent: 0.95 },
  { ticker: 'NFLX', name: 'Netflix Inc.', price: 567.89, change: 12.34, changePercent: 2.22 },
  { ticker: 'UNH', name: 'UnitedHealth', price: 523.45, change: -5.67, changePercent: -1.07 },
  { ticker: 'CRM', name: 'Salesforce Inc.', price: 289.34, change: 4.56, changePercent: 1.60 },
  { ticker: 'AMD', name: 'AMD Inc.', price: 178.90, change: 8.45, changePercent: 4.96 },
  { ticker: 'QCOM', name: 'Qualcomm Inc.', price: 167.23, change: 3.45, changePercent: 2.11 },
  { ticker: 'INTC', name: 'Intel Corp.', price: 43.67, change: -1.23, changePercent: -2.74 },
  { ticker: 'INTU', name: 'Intuit Inc.', price: 634.56, change: 5.67, changePercent: 0.90 },
  { ticker: 'AMGN', name: 'Amgen Inc.', price: 287.45, change: 2.34, changePercent: 0.82 },
  { ticker: 'AMAT', name: 'Applied Materials', price: 198.67, change: 4.56, changePercent: 2.35 },
  { ticker: 'ISRG', name: 'Intuitive Surgical', price: 389.23, change: -3.45, changePercent: -0.88 },
  { ticker: 'BKNG', name: 'Booking Holdings', price: 3678.90, change: 45.67, changePercent: 1.26 },
  { ticker: 'GILD', name: 'Gilead Sciences', price: 78.45, change: 1.23, changePercent: 1.59 },
  { ticker: 'ADP', name: 'ADP Inc.', price: 245.67, change: 2.34, changePercent: 0.96 },
  { ticker: 'MDLZ', name: 'Mondelez Int.', price: 73.45, change: 0.56, changePercent: 0.77 },
  { ticker: 'REGN', name: 'Regeneron Pharma', price: 934.56, change: -12.34, changePercent: -1.30 },
].map(stock => ({
  ...stock,
  priceHistory: generatePriceHistory(stock.price)
}));

export const userMostTraded = [
  { ticker: 'NVDA', trades: 24, volume: 156000 },
  { ticker: 'TSLA', trades: 18, volume: 89000 },
  { ticker: 'AAPL', trades: 15, volume: 234000 },
  { ticker: 'AMD', trades: 12, volume: 67000 },
  { ticker: 'MSFT', trades: 10, volume: 45000 },
];

export const userStats = {
  totalProfit: 12847.56,
  totalTrades: 156,
  winRate: 68.5,
  bestTrade: { ticker: 'NVDA', profit: 3420.00 },
  worstTrade: { ticker: 'INTC', profit: -890.00 },
};
