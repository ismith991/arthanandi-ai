"use client"

import { useState, useMemo } from "react"
import { Search, Activity, Brain, Zap, Target, AlertTriangle, BarChart3, Shield, Newspaper, Play } from "lucide-react"

const PATTERN_TYPES = {
  candlestick: { name: "Candlestick Patterns", patterns: [
    { id: "doji", name: "Doji", description: "Indecision candle" },
    { id: "hammer", name: "Hammer", description: "Bullish reversal" },
    { id: "engulfing_bull", name: "Bullish Engulfing", description: "Bullish reversal" },
    { id: "morning_star", name: "Morning Star", description: "3-candle bullish" },
  ]},
  chart: { name: "Chart Patterns", patterns: [
    { id: "double_top", name: "Double Top", description: "Bearish reversal" },
    { id: "double_bottom", name: "Double Bottom", description: "Bullish reversal" },
    { id: "flag_bull", name: "Bull Flag", description: "Short-term bullish" },
  ]},
  technical: { name: "Technical Indicators", patterns: [
    { id: "rsi_oversold", name: "RSI Oversold", description: "Potential buy" },
    { id: "rsi_overbought", name: "RSI Overbought", description: "Potential sell" },
    { id: "macd_cross_up", name: "MACD Cross Up", description: "Bullish" },
  ]},
  ai: { name: "AI Detected", patterns: [
    { id: "anomaly", name: "Price Anomaly", description: "Unusual movement" },
    { id: "breakout_ai", name: "AI Breakout", description: "ML-predicted" },
  ]}
}

const STOCKS = [
  { symbol: "NABIL", name: "Nabil Bank", price: 1285, change: 1.34, rsi: 65, macd: 12.5 },
  { symbol: "NMB", name: "NMB Bank", price: 380, change: 2.10, rsi: 58, macd: 8.2 },
  { symbol: "HBL", name: "HBL Bank", price: 418, change: 2.96, rsi: 72, macd: 15.8 },
  { symbol: "EBL", name: "Everest Bank", price: 1950, change: -1.27, rsi: 42, macd: -3.5 },
  { symbol: "NICA", name: "Nica Insurance", price: 890, change: 3.45, rsi: 68, macd: 9.8 },
]

function RiskCalculator({ stock }) {
  const [positionSize, setPositionSize] = useState(100000)
  const [stopLoss, setStopLoss] = useState(5)
  const [riskReward, setRiskReward] = useState(2)
  const [accountBalance, setAccountBalance] = useState(1000000)

  const calc = useMemo(() => {
    const riskAmount = positionSize * (stopLoss / 100)
    const shares = Math.floor(positionSize / stock.price)
    return {
      shares,
      riskAmount,
      potentialGain: shares * stock.price * (riskReward * stopLoss / 100),
      riskPercent: (riskAmount / accountBalance) * 100,
      breakEven: stock.price * (1 + stopLoss / 100),
      targetPrice: stock.price * (1 + (stopLoss * riskReward) / 100),
    }
  }, [positionSize, stopLoss, riskReward, accountBalance, stock.price])

  return (
    <div className="bg-[#0d1117] rounded-xl p-4 border border-[#30363d]">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Shield className="w-5 h-5 text-[#00E676]" />Risk Calculator</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <input type="number" value={positionSize} onChange={e => setPositionSize(Number(e.target.value))} placeholder="Position Size" className="p-2 bg-[#161b22] border border-[#30363d] rounded-lg text-sm" />
        <input type="number" value={accountBalance} onChange={e => setAccountBalance(Number(e.target.value))} placeholder="Account Balance" className="p-2 bg-[#161b22] border border-[#30363d] rounded-lg text-sm" />
        <input type="number" value={stopLoss} onChange={e => setStopLoss(Number(e.target.value))} placeholder="Stop Loss %" className="p-2 bg-[#161b22] border border-[#30363d] rounded-lg text-sm" />
        <input type="number" value={riskReward} onChange={e => setRiskReward(Number(e.target.value))} placeholder="Risk/Reward" className="p-2 bg-[#161b22] border border-[#30363d] rounded-lg text-sm" />
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
        <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">Shares</div><div className="font-semibold">{calc.shares}</div></div>
        <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">Risk</div><div className="font-semibold text-red-400">NPR {calc.riskAmount.toLocaleString()}</div></div>
        <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">Reward</div><div className="font-semibold text-green-400">NPR {calc.potentialGain.toLocaleString()}</div></div>
        <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">Breakeven</div><div className="font-semibold">NPR {calc.breakEven.toFixed(0)}</div></div>
        <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">Target</div><div className="font-semibold text-[#00E676]">NPR {calc.targetPrice.toFixed(0)}</div></div>
        <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">R:R</div><div className="font-semibold text-green-400">1:{riskReward}</div></div>
      </div>
    </div>
  )
}

function PortfolioStressTester({ stocks }) {
  const portfolio = [
    { symbol: "NABIL", allocation: 30 }, { symbol: "NMB", allocation: 25 }, { symbol: "HBL", allocation: 25 }, { symbol: "EBL", allocation: 10 }, { symbol: "NICA", allocation: 10 },
  ]
  const scenarios = [
    { name: "Market Crash", change: -30, label: "Severe" },
    { name: "Bear Market", change: -15, label: "High" },
    { name: "Correction", change: -8, label: "Medium" },
    { name: "Normal", change: 0, label: "Low" },
    { name: "Bull Run", change: 10, label: "Normal" },
  ]
  const totalValue = portfolio.reduce((sum, p) => { const s = stocks.find(x => x.symbol === p.symbol); return sum + (s ? 100000 * p.allocation / 100 : 0) }, 0)

  const getSeverityClass = (label) => {
    if (label === "Severe") return "bg-red-500/20 text-red-400"
    if (label === "High") return "bg-orange-500/20 text-orange-400"
    if (label === "Medium") return "bg-yellow-500/20 text-yellow-400"
    return "bg-green-500/20 text-green-400"
  }

  return (
    <div className="bg-[#0d1117] rounded-xl p-4 border border-[#30363d]">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-yellow-500" />Portfolio Stress Tester</h3>
      <table className="w-full text-sm">
        <thead><tr className="border-b border-[#30363d] text-gray-400"><th className="text-left p-2">Scenario</th><th className="text-left p-2">Severity</th><th className="text-right p-2">Value</th><th className="text-right p-2">Change</th></tr></thead>
        <tbody>
          {scenarios.map(s => {
            const val = portfolio.reduce((sum, p) => { const st = stocks.find(x => x.symbol === p.symbol); return sum + (st ? 100000 * p.allocation / 100 * (1 + s.change * (st.change > 0 ? 1.2 : 0.8) / 100) : 0) }, 0)
            const ch = ((val - totalValue) / totalValue) * 100
            return <tr key={s.name} className="border-b border-[#30363d] hover:bg-[#161b22]">
              <td className="p-2 font-medium">{s.name}</td>
              <td className="p-2"><span className={"px-2 py-0.5 rounded text-xs " + getSeverityClass(s.label)}>{s.label}</span></td>
              <td className="p-2 text-right">NPR {val.toLocaleString()}</td>
              <td className={"p-2 text-right " + (ch >= 0 ? "text-green-400" : "text-red-400")}>{ch >= 0 ? "+" : ""}{ch.toFixed(2)}%</td>
            </tr>
          })}
        </tbody>
      </table>
    </div>
  )
}

function NewsSentiment() {
  const news = [
    { id: 1, headline: "Nabil Bank reports 15% YoY profit growth", sentiment: "bullish", source: "Kathmandu Post", time: "2h ago", impact: "high" },
    { id: 2, headline: "Nepal Rastra Bank maintains policy rate", sentiment: "neutral", source: "Business Age", time: "4h ago", impact: "medium" },
    { id: 3, headline: "Hydropower sector faces monsoon challenges", sentiment: "bearish", source: "Nepali Times", time: "6h ago", impact: "high" },
    { id: 4, headline: "NEPSE index reaches new high", sentiment: "bullish", source: "ShareBazar", time: "12h ago", impact: "high" },
  ]
  const score = useMemo(() => { const w = { bullish: 1, neutral: 0, bearish: -1 }, iw = { high: 2, medium: 1, low: 0.5 }; return (news.reduce((s, n) => s + w[n.sentiment] * iw[n.impact], 0) / (news.length * 2)) * 100 }, [news])

  const getSentimentClass = (sentiment) => {
    if (sentiment === "bullish") return "bg-green-500/20 text-green-400"
    if (sentiment === "bearish") return "bg-red-500/20 text-red-400"
    return "bg-gray-500/20 text-gray-400"
  }

  const sentimentLabel = score > 20 ? "Bullish" : score < -20 ? "Bearish" : "Neutral"
  const sentimentColor = score > 20 ? "text-green-400" : score < -20 ? "text-red-400" : "text-yellow-400"
  const barColor = score > 20 ? "bg-green-500" : score < -20 ? "bg-red-500" : "bg-yellow-500"

  return (
    <div className="bg-[#0d1117] rounded-xl p-4 border border-[#30363d]">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Newspaper className="w-5 h-5 text-blue-400" />News Sentiment</h3>
      <div className="flex items-center gap-3 mb-4 p-3 bg-[#161b22] rounded-lg">
        <span className="text-sm text-gray-400">Overall:</span>
        <div className="flex-1 h-2 bg-[#30363d] rounded-full"><div className={barColor + " h-full"} style={{ width: Math.abs(score) + 50 + "%" }} /></div>
        <span className={"font-bold " + sentimentColor}>{sentimentLabel}</span>
      </div>
      <div className="space-y-2 max-h-[250px] overflow-y-auto">
        {news.map(n => (
          <div key={n.id} className="p-3 bg-[#161b22] rounded-lg">
            <div className="flex justify-between gap-2"><p className="text-sm text-white flex-1">{n.headline}</p><span className={"px-2 py-0.5 rounded text-xs " + getSentimentClass(n.sentiment)}>{n.sentiment}</span></div>
            <div className="text-xs text-gray-500 mt-1">{n.source} • {n.time} • <span className={n.impact === "high" ? "text-red-400" : "text-yellow-400"}>{n.impact} impact</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}

function StrategyOptimizer({ stock }) {
  const [strategy, setStrategy] = useState({ entryType: "rsi_oversold", stopLoss: 5, takeProfit: 10 })
  const [optimizing, setOptimizing] = useState(false)
  const [results, setResults] = useState(null)

  const runOptimization = () => {
    setOptimizing(true)
    setTimeout(() => {
      const combos = []
      ;["rsi_oversold", "macd_cross_up"].forEach(entry => {
        ;[3, 5, 7].forEach(sl => {
          ;[5, 10, 15].forEach(tp => {
            const returns = (Math.random() - 0.3) * 30
            combos.push({ entry, sl, tp, return: returns, winRate: 30 + Math.random() * 40 })
          })
        })
      })
      combos.sort((a, b) => b.return - a.return)
      setResults(combos.slice(0, 5))
      setOptimizing(false)
    }, 1500)
  }

  return (
    <div className="bg-[#0d1117] rounded-xl p-4 border border-[#30363d]">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Zap className="w-5 h-5 text-yellow-400" />Strategy Optimizer</h3>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <select value={strategy.entryType} onChange={e => setStrategy({ ...strategy, entryType: e.target.value })} className="p-2 bg-[#161b22] border border-[#30363d] rounded-lg text-sm">
          <option value="rsi_oversold">RSI Oversold</option>
          <option value="rsi_overbought">RSI Overbought</option>
          <option value="macd_cross_up">MACD Cross Up</option>
        </select>
        <input type="number" value={strategy.stopLoss} onChange={e => setStrategy({ ...strategy, stopLoss: Number(e.target.value) })} placeholder="Stop Loss %" className="p-2 bg-[#161b22] border border-[#30363d] rounded-lg text-sm" />
        <input type="number" value={strategy.takeProfit} onChange={e => setStrategy({ ...strategy, takeProfit: Number(e.target.value) })} placeholder="Take Profit %" className="p-2 bg-[#161b22] border border-[#30363d] rounded-lg text-sm" />
      </div>
      <button onClick={runOptimization} disabled={optimizing} className="w-full py-2 bg-[#00E676]/20 text-[#00E676] rounded-lg hover:bg-[#00E676]/30 flex items-center justify-center gap-2">
        {optimizing ? <Activity className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />} {optimizing ? "Optimizing..." : "Run Optimization"}
      </button>
      {results && (
        <div className="mt-4 space-y-2">
          {results.map((r, i) => (
            <div key={i} className="p-3 bg-[#161b22] rounded-lg flex justify-between items-center">
              <div><div className="text-sm font-medium">{r.entry.replace("_", " ")}</div><div className="text-xs text-gray-500">SL: {r.sl}% | TP: {r.tp}%</div></div>
              <div className="text-right"><div className={"text-sm font-bold " + (r.return >= 0 ? "text-green-400" : "text-red-400")}>{r.return >= 0 ? "+" : ""}{r.return.toFixed(1)}%</div><div className="text-xs text-gray-500">{r.winRate.toFixed(0)}% WR</div></div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function BacktestPanel() {
  const [result, setResult] = useState(null)

  const runBacktest = () => {
    const data = []
    let price = 1000
    for (let i = 0; i < 90; i++) {
      price = price * (1 + (Math.random() - 0.48) * 0.03)
      data.push(price)
    }
    setResult({ data, return: (Math.random() - 0.3) * 20, winRate: 30 + Math.random() * 40, trades: Math.floor(Math.random() * 20 + 5), finalCapital: 100000 * (1 + (Math.random() - 0.3) * 0.2) })
  }

  return (
    <div className="bg-[#0d1117] rounded-xl p-4 border border-[#30363d]">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-purple-400" />Backtesting</h3>
      <button onClick={runBacktest} className="px-4 py-2 bg-[#00E676]/20 text-[#00E676] rounded-lg hover:bg-[#00E676]/30 flex items-center gap-2"><Play className="w-4 h-4" /> Run Backtest</button>
      {result && (
        <div className="mt-4 grid grid-cols-4 gap-2">
          <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">Return</div><div className={"font-bold " + (result.return >= 0 ? "text-green-400" : "text-red-400")}>{result.return >= 0 ? "+" : ""}{result.return.toFixed(1)}%</div></div>
          <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">Win Rate</div><div className="font-bold text-white">{result.winRate.toFixed(0)}%</div></div>
          <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">Trades</div><div className="font-bold text-white">{result.trades}</div></div>
          <div className="bg-[#161b22] p-2 rounded text-center"><div className="text-xs text-gray-500">Final</div><div className="font-bold text-[#00E676]">NPR {result.finalCapital.toLocaleString()}</div></div>
        </div>
      )}
    </div>
  )
}

export default function AISignals() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStock, setSelectedStock] = useState(STOCKS[0])
  const [activeTab, setActiveTab] = useState("patterns")
  const [activePatternCat, setActivePatternCat] = useState("candlestick")

  const filteredStocks = useMemo(() => STOCKS.filter(s => s.symbol.toLowerCase().includes(searchTerm.toLowerCase()) || s.name.toLowerCase().includes(searchTerm.toLowerCase())), [searchTerm])

  const getTabClass = (tab) => "px-4 py-2 rounded-lg text-sm font-medium transition-all " + (activeTab === tab ? "bg-[#00E676]/20 text-[#00E676] border border-[#00E676]/30" : "bg-[#161b22] hover:bg-[#1a1f2e]")
  const getPatternCatClass = (cat) => "px-3 py-1.5 rounded-lg text-sm " + (activePatternCat === cat ? "bg-[#00E676]/20 text-[#00E676]" : "bg-[#161b22]")
  const getStockButtonClass = (symbol) => "w-full p-3 rounded-lg text-left transition-all " + (selectedStock.symbol === symbol ? "bg-[#00E676]/20 border border-[#00E676]/30" : "bg-[#161b22] hover:bg-[#1a1f2e]")
  const getRSIColor = (rsi) => rsi > 70 ? "text-red-400" : rsi < 30 ? "text-green-400" : "text-white"
  const getMACDColor = (macd) => macd > 0 ? "text-green-400" : "text-red-400"
  const getChangeColor = (change) => change >= 0 ? "text-green-400" : "text-red-400"

  return (
    <div className="min-h-screen bg-[#06060A] text-white p-4 md:p-6">
      <div className="max-w-[1600px] mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#00E676] to-[#00C853] bg-clip-text text-transparent flex items-center gap-3">
            <Brain className="w-8 h-8 text-[#00E676]" /> AI Signals Hub
          </h1>
          <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" /><input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search stocks..." className="pl-10 pr-4 py-2 bg-[#161b22] border border-[#30363d] rounded-xl text-sm w-48" /></div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <div className="lg:col-span-1 bg-[#0d1117] rounded-xl p-4 border border-[#30363d]">
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2"><Target className="w-5 h-5 text-[#00E676]" />Select Stock</h2>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {filteredStocks.map(stock => (
                <button key={stock.symbol} onClick={() => setSelectedStock(stock)} className={getStockButtonClass(stock.symbol)}>
                  <div className="flex justify-between items-center">
                    <div><div className="font-semibold">{stock.symbol}</div><div className="text-xs text-gray-500">{stock.name}</div></div>
                    <div className="text-right"><div className="font-semibold">NPR {stock.price}</div><div className={"text-xs " + getChangeColor(stock.change)}>{stock.change >= 0 ? "+" : ""}{stock.change}%</div></div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="bg-[#0d1117] rounded-xl p-4 border border-[#30363d]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold flex items-center gap-2"><Activity className="w-5 h-5 text-[#00E676]" />{selectedStock.name} ({selectedStock.symbol})</h2>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-[#161b22] rounded-lg text-sm">RSI: <span className={getRSIColor(selectedStock.rsi)}>{selectedStock.rsi}</span></span>
                  <span className="px-3 py-1 bg-[#161b22] rounded-lg text-sm">MACD: <span className={getMACDColor(selectedStock.macd)}>{selectedStock.macd.toFixed(1)}</span></span>
                </div>
              </div>
              
              <div className="flex gap-2 mb-4 flex-wrap">
                {["patterns", "backtest", "optimizer", "risk", "stress", "news"].map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={getTabClass(tab)}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
                ))}
              </div>

              {activeTab === "patterns" && (
                <div>
                  <div className="flex gap-2 mb-4">
                    {Object.keys(PATTERN_TYPES).map(cat => (
                      <button key={cat} onClick={() => setActivePatternCat(cat)} className={getPatternCatClass(cat)}>{PATTERN_TYPES[cat].name}</button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {PATTERN_TYPES[activePatternCat].patterns.map(p => (
                      <div key={p.id} className="p-3 bg-[#161b22] rounded-lg hover:bg-[#1a1f2e] cursor-pointer">
                        <div className="font-medium text-sm">{p.name}</div>
                        <div className="text-xs text-gray-500">{p.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "backtest" && <BacktestPanel />}
              {activeTab === "optimizer" && <StrategyOptimizer stock={selectedStock} />}
              {activeTab === "risk" && <RiskCalculator stock={selectedStock} />}
              {activeTab === "stress" && <PortfolioStressTester stocks={STOCKS} />}
              {activeTab === "news" && <NewsSentiment />}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
