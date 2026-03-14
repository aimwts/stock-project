'use client';
import { useEffect, useState } from 'react';

const MY_PORTFOLIO = {
  "AAPL": { shares: 10, avgPrice: 150.00 },
  "TSLA": { shares: 5, avgPrice: 175.00 },
  "BTC-USD": { shares: 0.1, avgPrice: 45000.00 },
  "AMD": { shares: 10, avgPrice: 140.00 },
  "DOCS": { shares: 10, avgPrice: 15.00 },
  "INTC": { shares: 10, avgPrice: 30.00 },
  "TSM": { shares: 10, avgPrice: 120.00 },
  "NVDA": { shares: 5, avgPrice: 700.00 },
  "QQQ": { shares: 2, avgPrice: 400.00 },
  "SPY": { shares: 2, avgPrice: 500.00 }
};

export default function StockDashboard() {
  const [stocks, setStocks] = useState<Record<string, number> | null>(null);
  const [loading, setLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const fetchStocks = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/stocks');
      const data = await res.json();
      if (!data.error) setStocks(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    fetchStocks();
    const interval = setInterval(fetchStocks, 60000);
    return () => clearInterval(interval);
  }, []);

  if (!stocks && loading) return <div className="p-10 text-center text-blue-400 animate-pulse font-mono">Loading System...</div>;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-xl font-black tracking-widest text-white">SENTINEL-X</h1>
            <p className={`text-[9px] font-bold ${isMuted ? 'text-yellow-600' : 'text-green-600'}`}>
              STATUS: {isMuted ? 'ALERTS MUTED' : 'SYSTEM ARMED'}
            </p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsMuted(!isMuted)} 
              className={`text-[10px] font-bold px-3 py-1 rounded transition-all border ${
                isMuted ? 'bg-yellow-600 border-yellow-500 text-black' : 'bg-red-600 border-red-500 text-white hover:bg-red-700'
              }`}
            >
              {isMuted ? 'RE-ARM ALERTS' : 'PANIC: MUTE ALL'}
            </button>
            <button onClick={fetchStocks} className="text-[10px] font-bold border border-slate-700 px-3 py-1 rounded hover:bg-white hover:text-black">
              SCAN
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {stocks && Object.entries(stocks).map(([ticker, currentPrice]) => {
            const holding = MY_PORTFOLIO[ticker as keyof typeof MY_PORTFOLIO];
            if (!holding) return null;
            
            const percentChange = ((currentPrice - holding.avgPrice) / holding.avgPrice) * 100;
            const isBullAlert = !isMuted && percentChange >= 8;
            const isBearAlert = !isMuted && percentChange <= -8;

            let cardStyles = "bg-slate-900 border-slate-800";
            let textStyles = "text-white";

            if (isBullAlert) {
              cardStyles = "bg-gradient-to-br from-yellow-400 to-amber-600 border-yellow-200 scale-[1.02] z-10 shadow-xl";
              textStyles = "text-amber-950";
            } else if (isBearAlert) {
              cardStyles = "bg-gradient-to-br from-red-600 to-rose-900 border-red-400 scale-[1.02] z-10 shadow-xl";
            }

            return (
              <div key={ticker} className={`relative overflow-hidden rounded-xl p-5 border transition-all duration-300 ${cardStyles}`}>
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className={`font-black text-2xl tracking-tighter ${textStyles}`}>{ticker}</h3>
                    <p className={`text-[10px] uppercase font-bold tracking-widest ${isBullAlert ? 'text-amber-900/70' : 'text-slate-500'}`}>
                      {holding.shares} Units
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`font-mono text-xl font-bold ${textStyles}`}>${currentPrice.toFixed(2)}</p>
                    <p className={`text-sm font-black ${isBullAlert ? 'text-amber-900' : (isBearAlert ? 'text-rose-100' : (percentChange >= 0 ? 'text-green-400' : 'text-red-400'))}`}>
                      {percentChange >= 0 ? '▲' : '▼'} {Math.abs(percentChange).toFixed(2)}%
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
