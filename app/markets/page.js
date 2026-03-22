"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity, Search, Bell, Menu, X, BarChart3, PieChart, RefreshCw } from "lucide-react";

const initialStocks = [
  { symbol: "NABIL", name: "Nabil Bank", sector: "Commercial Banks", price: 1285, change: 1.34, volume: "1.2M", high: 1295, low: 1260, pe: 12.5 },
  { symbol: "HBL", name: "Himalayan Bank", sector: "Commercial Banks", price: 418, change: 2.96, volume: "890K", high: 420, low: 405, pe: 8.2 },
  { symbol: "SCB", name: "Standard Chartered", sector: "Commercial Banks", price: 285, change: 1.06, volume: "450K", high: 288, low: 280, pe: 15.3 },
  { symbol: "EBL", name: "Everest Bank", sector: "Commercial Banks", price: 1950, change: -1.27, volume: "320K", high: 1980, low: 1940, pe: 11.8 },
  { symbol: "NMB", name: "NMB Bank", sector: "Commercial Banks", price: 342, change: 2.09, volume: "780K", high: 345, low: 332, pe: 9.4 },
  { symbol: "BOK", name: "Bank of Kathmandu", sector: "Commercial Banks", price: 425, change: -1.16, volume: "280K", high: 435, low: 420, pe: 7.8 },
  { symbol: "LBBL", name: "Laxmi Bikas Bank", sector: "Commercial Banks", price: 310, change: 1.64, volume: "560K", high: 315, low: 302, pe: 10.2 },
  { symbol: "GBIME", name: "Grameen Bikas", sector: "Commercial Banks", price: 310, change: 1.64, volume: "420K", high: 312, low: 300, pe: 8.9 },
  { symbol: "NICA", name: "NICA Bank", sector: "Commercial Banks", price: 862, change: -0.92, volume: "180K", high: 875, low: 855, pe: 13.5 },
  { symbol: "SANIMA", name: "Sanima Bank", sector: "Commercial Banks", price: 342, change: 2.40, volume: "650K", high: 348, low: 330, pe: 9.1 },
  { symbol: "ADBL", name: "Agriculture Dev Bank", sector: "Commercial Banks", price: 385, change: 1.32, volume: "380K", high: 390, low: 375, pe: 7.2 },
  { symbol: "PRVU", name: "Prabhu Bank", sector: "Commercial Banks", price: 245, change: 1.24, volume: "520K", high: 248, low: 240, pe: 8.5 },
  { symbol: "MNBBL", name: "Muktinath Bikas", sector: "Development Banks", price: 435, change: 3.57, volume: "680K", high: 440, low: 415, pe: 11.2 },
  { symbol: "CBBL", name: "Chhimek Bikas", sector: "Development Banks", price: 1250, change: -2.72, volume: "290K", high: 1295, low: 1240, pe: 14.8 },
  { symbol: "SICL", name: "Shikhar Insurance", sector: "Development Banks", price: 545, change: -2.15, volume: "187K", high: 560, low: 540, pe: 12.3 },
  { symbol: "SADBL", name: "Sadhan Bikas", sector: "Development Banks", price: 218, change: -2.24, volume: "152K", high: 225, low: 215, pe: 9.8 },
  { symbol: "GUFL", name: "Gurkhas Finance", sector: "Development Banks", price: 285, change: 3.64, volume: "321K", high: 290, low: 270, pe: 10.5 },
  { symbol: "MDB", name: "Miteri Development Bank", sector: "Development Banks", price: 325, change: 1.56, volume: "240K", high: 330, low: 315, pe: 8.7 },
  { symbol: "KDBL", name: "Karnali Development Bank", sector: "Development Banks", price: 198, change: 1.54, volume: "180K", high: 200, low: 192, pe: 7.9 },
  { symbol: "NHPC", name: "National Hydropower", sector: "Hydropower", price: 62, change: 5.08, volume: "1.2M", high: 65, low: 58, pe: 18.5 },
  { symbol: "AKPL", name: "Arun Kabeli Power", sector: "Hydropower", price: 178, change: 7.23, volume: "452K", high: 180, low: 165, pe: 22.3 },
  { symbol: "UPPER", name: "Upper Tamakoshi", sector: "Hydropower", price: 285, change: -2.73, volume: "524K", high: 295, low: 280, pe: 16.8 },
  { symbol: "KHNL", name: "Khanikhola Hydropower", sector: "Hydropower", price: 156, change: 4.00, volume: "280K", high: 160, low: 148, pe: 14.2 },
  { symbol: "RHPC", name: "Ridi Hydropower", sector: "Hydropower", price: 98, change: 3.16, volume: "350K", high: 100, low: 93, pe: 12.8 },
  { symbol: "SPHL", name: "Sanima Mai Hydropower", sector: "Hydropower", price: 215, change: 2.38, volume: "190K", high: 218, low: 208, pe: 15.5 },
  { symbol: "PPC", name: "Panchthar Power", sector: "Hydropower", price: 342, change: 2.09, volume: "120K", high: 345, low: 330, pe: 11.2 },
  { symbol: "CHCL", name: "Chhattis Hydropower", sector: "Hydropower", price: 425, change: 1.67, volume: "85K", high: 430, low: 415, pe: 13.8 },
  { symbol: "NMBF1", name: "NMB MF1", sector: "Mutual Funds", price: 15.2, change: 0.66, volume: "120K", high: 15.4, low: 15.0, pe: 0 },
  { symbol: "LMBF", name: "Laxmi MF", sector: "Mutual Funds", price: 12.8, change: 0.79, volume: "85K", high: 13.0, low: 12.5, pe: 0 },
  { symbol: "SMBF", name: "Sanjib MF", sector: "Mutual Funds", price: 10.5, change: -0.94, volume: "65K", high: 10.7, low: 10.3, pe: 0 },
  { symbol: "KMF", name: "Kumarika MF", sector: "Mutual Funds", price: 9.8, change: 1.03, volume: "45K", high: 10.0, low: 9.6, pe: 0 },
  { symbol: "BPCL", name: "Bhotekoshi Power", sector: "Manufacturing", price: 520, change: -0.95, volume: "95K", high: 530, low: 515, pe: 18.2 },
  { symbol: "HIDCL", name: "Hydropower Inv Dev", sector: "Manufacturing", price: 185, change: -1.60, volume: "210K", high: 190, low: 182, pe: 14.5 },
  { symbol: "SHEL", name: "Shree Electronics", sector: "Manufacturing", price: 890, change: -0.56, volume: "45K", high: 900, low: 880, pe: 25.3 },
  { symbol: "SFL", name: "Shivam Finance", sector: "Manufacturing", price: 425, change: 1.19, volume: "180K", high: 430, low: 415, pe: 11.8 },
  { symbol: "ICFC", name: "ICFC Finance", sector: "Finance", price: 198, change: -1.98, volume: "223K", high: 205, low: 195, pe: 10.5 },
  { symbol: "GFCL", name: "Goodwill Finance", sector: "Finance", price: 312, change: 1.30, volume: "145K", high: 315, low: 305, pe: 9.8 },
  { symbol: "BMF", name: "Bates Capital", sector: "Finance", price: 145, change: 2.11, volume: "98K", high: 148, low: 140, pe: 8.2 },
  { symbol: "JFL", name: "Janata Finance", sector: "Finance", price: 265, change: 1.92, volume: "175K", high: 268, low: 258, pe: 11.5 },
  { symbol: "SFC", name: "Shangri-la Finance", sector: "Finance", price: 385, change: 1.32, volume: "120K", high: 390, low: 375, pe: 12.8 },
  { symbol: "OHL", name: "Oriental Hotels", sector: "Hotels", price: 420, change: 2.44, volume: "180K", high: 425, low: 405, pe: 18.5 },
  { symbol: "TRH", name: "Tara Rafting Hotel", sector: "Hotels", price: 285, change: 1.79, volume: "95K", high: 290, low: 275, pe: 15.2 },
  { symbol: "SHL", name: "Soaltee Hotel", sector: "Hotels", price: 168, change: 1.82, volume: "250K", high: 170, low: 162, pe: 14.8 },
  { symbol: "NLIC", name: "National Life Insurance", sector: "Insurance", price: 890, change: 2.53, volume: "145K", high: 895, low: 860, pe: 22.5 },
  { symbol: "LIC", name: "Life Insurance Corp", sector: "Insurance", price: 1850, change: 1.65, volume: "95K", high: 1860, low: 1810, pe: 24.8 },
  { symbol: "SIC", name: "Shikhar Insurance", sector: "Insurance", price: 1245, change: 1.22, volume: "120K", high: 1255, low: 1220, pe: 20.5 },
  { symbol: "NUI", name: "Neco Insurance", sector: "Insurance", price: 545, change: 0.93, volume: "110K", high: 550, low: 535, pe: 17.8 },
  { symbol: "RLI", name: "Rastriya Beema", sector: "Insurance", price: 1580, change: -0.94, volume: "45K", high: 1600, low: 1570, pe: 21.2 },
  { symbol: "NPL", name: "Nepal Power Ltd", sector: "Others", price: 225, change: 2.27, volume: "320K", high: 230, low: 218, pe: 16.8 },
  { symbol: "CEI", name: "Construct Engineers", sector: "Others", price: 485, change: 1.04, volume: "65K", high: 490, low: 475, pe: 19.5 },
  { symbol: "GER", name: "Green Energy Dev", sector: "Others", price: 312, change: 2.30, volume: "185K", high: 315, low: 300, pe: 15.8 },
  { symbol: "ALICL", name: "Asian Life Insurance", sector: "Others", price: 685, change: 0.74, volume: "88K", high: 692, low: 675, pe: 19.2 },
];

const ipoCalendar = [
  { symbol: "AHL", name: "Alpine Hydropower", status: "Upcoming", issueDate: "Mar 15, 2026", price: "Rs. 100" },
  { symbol: "SMJC", name: "Sajha Milk", status: "Open", issueDate: "Mar 8-12, 2026", price: "Rs. 150" },
  { symbol: "NIFRA", name: "Nepal Infra", status: "Upcoming", issueDate: "Mar 20, 2026", price: "Rs. 100" },
];

const sectorData = [
  { name: "Commercial Banks", change: 1.24 },
  { name: "Development Banks", change: 0.87 },
  { name: "Hydropower", change: 2.45 },
  { name: "Mutual Funds", change: 0.32 },
  { name: "Finance", change: 1.56 },
  { name: "Hotels", change: 1.78 },
  { name: "Insurance", change: 1.12 },
  { name: "Manufacturing", change: -0.56 },
];

export default function MarketsPage() {
  const [stocks, setStocks] = useState(initialStocks);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => prev.map(s => ({
        ...s,
        price: parseFloat((s.price * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2)),
        change: parseFloat((s.change + (Math.random() - 0.5) * 0.1).toFixed(2))
      })));
      setLastUpdate(new Date());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const topGainers = [...stocks].sort((a, b) => b.change - a.change).slice(0, 5);
  const topLosers = [...stocks].sort((a, b) => a.change - b.change).slice(0, 5);
  const filteredStocks = stocks.filter(s => s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || s.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const sectors = ["All", ...new Set(stocks.map(s => s.sector))];

  return (
    <div className="min-h-screen bg-[#06060a] text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-black" />
            </div>
            <span className="font-bold text-xl">Arthanandi</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="/markets" className="text-emerald-400">Markets</a>
            <a href="/ai-signals" className="text-gray-400 hover:text-white">AI Signals</a>
            <a href="/screener" className="text-gray-400 hover:text-white">Screener</a>
            <a href="/portfolio" className="text-gray-400 hover:text-white">Portfolio</a>
          </div>
        </div>
      </nav>

      <section className="pt-24 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Markets</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <RefreshCw className="w-4 h-4 animate-spin" />
              {lastUpdate.toLocaleTimeString()}
            </div>
          </div>

          <div className="flex gap-2 mb-6">
            {["overview", "stocks", "compare"].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={"px-4 py-2 rounded-lg text-sm font-medium " + (activeTab === tab ? "bg-emerald-500 text-black" : "bg-white/5 text-gray-400")}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === "overview" && (
            <>
              <div className="grid grid-cols-5 gap-4 mb-8">
                {[{ label: "Advances", value: 145, color: "text-emerald-400" }, { label: "Declines", value: 98, color: "text-red-400" }, { label: "Unchanged", value: 12, color: "text-gray-400" }, { label: "New Highs", value: 8, color: "text-emerald-400" }, { label: "New Lows", value: 3, color: "text-red-400" }].map(item => (
                  <div key={item.label} className="bg-[#12121a] rounded-xl p-4 border border-white/5">
                    <div className="text-gray-400 text-sm mb-1">{item.label}</div>
                    <div className={"text-2xl font-bold " + item.color}>{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-semibold text-emerald-400 mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5" /> Top Gainers</h3>
                  <div className="space-y-3">
                    {topGainers.map(stock => (
                      <motion.div key={stock.symbol} whileHover={{ scale: 1.02 }} className="bg-[#12121a] rounded-xl p-4 border border-white/5">
                        <div className="flex justify-between">
                          <div><div className="font-semibold">{stock.symbol}</div><div className="text-xs text-gray-500">{stock.name}</div></div>
                          <div className="text-right"><div className="text-emerald-400 font-bold">▲ {stock.change.toFixed(2)}%</div><div className="text-gray-400">Rs. {stock.price}</div></div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-red-400 mb-4 flex items-center gap-2"><TrendingDown className="w-5 h-5" /> Top Losers</h3>
                  <div className="space-y-3">
                    {topLosers.map(stock => (
                      <motion.div key={stock.symbol} whileHover={{ scale: 1.02 }} className="bg-[#12121a] rounded-xl p-4 border border-white/5">
                        <div className="flex justify-between">
                          <div><div className="font-semibold">{stock.symbol}</div><div className="text-xs text-gray-500">{stock.name}</div></div>
                          <div className="text-right"><div className="text-red-400 font-bold">▼ {Math.abs(stock.change).toFixed(2)}%</div><div className="text-gray-400">Rs. {stock.price}</div></div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-[#12121a] rounded-2xl p-6 border border-white/5">
                  <h3 className="text-lg font-semibold mb-6">Sector Performance</h3>
                  {sectorData.map((sector, i) => (
                    <motion.div key={sector.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="mb-3">
                      <div className="flex justify-between text-sm mb-1"><span className="text-gray-300">{sector.name}</span><span className={sector.change >= 0 ? "text-emerald-400" : "text-red-400"}>{sector.change >= 0 ? "▲" : "▼"} {Math.abs(sector.change).toFixed(2)}%</span></div>
                      <div className="h-2 bg-white/10 rounded-full"><motion.div initial={{ width: 0 }} animate={{ width: (Math.abs(sector.change) / 3 * 100) + "%" }} className={"h-full rounded-full " + (sector.change >= 0 ? "bg-emerald-500" : "bg-red-500")} /></div>
                    </motion.div>
                  ))}
                </div>
                <div className="bg-[#12121a] rounded-2xl p-6 border border-white/5">
                  <h3 className="text-lg font-semibold mb-6">IPO Calendar</h3>
                  {ipoCalendar.map((ipo, i) => (
                    <motion.div key={ipo.symbol} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-4 bg-white/5 rounded-xl mb-3">
                      <div className="flex justify-between items-center">
                        <div><div className="font-semibold">{ipo.symbol} <span className={"text-xs px-2 py-0.5 rounded-full ml-2 " + (ipo.status === "Open" ? "bg-emerald-500/20 text-emerald-400" : "bg-yellow-500/20 text-yellow-400")}>{ipo.status}</span></div><div className="text-sm text-gray-400">{ipo.name}</div></div>
                        <div className="text-right"><div className="text-gray-300">{ipo.issueDate}</div><div className="text-xs text-gray-500">{ipo.price}</div></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "stocks" && (
            <>
              <div className="mb-6">
                <input type="text" placeholder="Search stocks..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 bg-[#12121a] border border-white/5 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500" />
              </div>
              <div className="bg-[#12121a] rounded-2xl border border-white/5 overflow-hidden">
                <table className="w-full">
                  <thead><tr className="border-b border-white/5 text-left text-gray-400">
                    <th className="p-4">Symbol</th><th className="p-4">Sector</th><th className="p-4">Price</th><th className="p-4">Change</th><th className="p-4">Volume</th><th className="p-4">P/E</th>
                  </tr></thead>
                  <tbody>
                    {filteredStocks.map(stock => (
                      <tr key={stock.symbol} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-4"><div className="font-semibold">{stock.symbol}</div><div className="text-xs text-gray-500">{stock.name}</div></td>
                        <td className="p-4 text-gray-300">{stock.sector}</td>
                        <td className="p-4 font-medium">Rs. {stock.price}</td>
                        <td className={"p-4 font-medium " + (stock.change >= 0 ? "text-emerald-400" : "text-red-400")}>{stock.change >= 0 ? "▲" : "▼"} {Math.abs(stock.change).toFixed(2)}%</td>
                        <td className="p-4 text-gray-400">{stock.volume}</td>
                        <td className="p-4 text-gray-400">{stock.pe > 0 ? stock.pe : "N/A"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "compare" && (
            <div className="bg-[#12121a] rounded-2xl p-12 border border-white/5 text-center">
              <BarChart3 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Stock Comparison</h3>
              <p className="text-gray-400">Select stocks above to compare metrics</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
