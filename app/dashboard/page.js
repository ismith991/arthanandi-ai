"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { createChart, ColorType, CrosshairMode } from "lightweight-charts"
import { 
  Search, Maximize2, Minimize2, Settings, Download, 
  TrendingUp, TrendingDown, Plus, X, Layers, Pencil,
  LineChart, BarChart2, Activity, Move, ZoomIn, ZoomOut,
  RotateCcw, Save, Share2, Star, MoreVertical, ChevronDown,
  ArrowUpRight, ArrowDownRight, Clock, RefreshCw, Grid
} from "lucide-react"

// Generate realistic stock data
function generateStockData(days = 365, startPrice = 1000) {
  const data = []
  let price = startPrice
  const now = new Date()
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    
    const volatility = 0.02
    const change = (Math.random() - 0.48) * volatility * price
    const open = price
    const close = price + change
    const high = Math.max(open, close) + Math.random() * volatility * price * 0.5
    const low = Math.min(open, close) - Math.random() * volatility * price * 0.5
    const volume = Math.floor(50000 + Math.random() * 200000)
    
    data.push({
      time: date.toISOString().split('T')[0],
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low: +low.toFixed(2),
      close: +close.toFixed(2),
      volume,
    })
    
    price = close
  }
  
  return data
}

// Calculate VWAP
function calculateVWAP(data) {
  let cumulativeTPV = 0
  let cumulativeVolume = 0
  
  return data.map(d => {
    const typicalPrice = (d.high + d.low + d.close) / 3
    cumulativeTPV += typicalPrice * d.volume
    cumulativeVolume += d.volume
    
    return {
      time: d.time,
      value: cumulativeVolume > 0 ? cumulativeTPV / cumulativeVolume : typicalPrice,
    }
  })
}

// Calculate Bollinger Bands
function calculateBollingerBands(data, period = 20, stdDev = 2) {
  const result = []
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push({ time: data[i].time, middle: null, upper: null, lower: null })
      continue
    }
    
    const slice = data.slice(i - period + 1, i + 1)
    const sum = slice.reduce((a, b) => a + b.close, 0)
    const mean = sum / period
    
    const squaredDiffs = slice.map(d => Math.pow(d.close - mean, 2))
    const variance = squaredDiffs.reduce((a, b) => a + b, 0) / period
    const std = Math.sqrt(variance)
    
    result.push({
      time: data[i].time,
      middle: mean,
      upper: mean + stdDev * std,
      lower: mean - stdDev * std,
    })
  }
  
  return result
}

// Calculate MACD
function calculateMACD(data, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  const ema = (arr, period) => {
    const k = 2 / (period + 1)
    const result = []
    let ema = arr[0]
    
    for (let i = 0; i < arr.length; i++) {
      ema = arr[i] * k + ema * (1 - k)
      result.push(ema)
    }
    return result
  }
  
  const closes = data.map(d => d.close)
  const fastEMA = ema(closes, fastPeriod)
  const slowEMA = ema(closes, slowPeriod)
  
  const macdLine = fastEMA.map((f, i) => f - slowEMA[i])
  const signalLine = ema(macdLine, signalPeriod)
  const histogram = macdLine.map((m, i) => m - signalLine[i])
  
  return {
    macd: data.map((d, i) => ({ time: d.time, value: macdLine[i] })),
    signal: data.map((d, i) => ({ time: d.time, value: signalLine[i] })),
    histogram: data.map((d, i) => ({ 
      time: d.time, 
      value: histogram[i],
      color: histogram[i] >= 0 ? '#00c853' : '#ef4444'
    })),
  }
}

// Calculate Volume Profile
function calculateVolumeProfile(data, bins = 20) {
  const prices = []
  const volumes = []
  
  data.forEach(d => {
    prices.push(d.close, d.open, d.high, d.low)
    volumes.push(d.volume)
  })
  
  const minPrice = Math.min(...data.map(d => d.low))
  const maxPrice = Math.max(...data.map(d => d.high))
  const priceStep = (maxPrice - minPrice) / bins
  
  const profile = Array(bins).fill(0)
  
  data.forEach(d => {
    const binIndex = Math.min(
      Math.floor((d.close - minPrice) / priceStep),
      bins - 1
    )
    profile[binIndex] += d.volume
  })
  
  const maxVol = Math.max(...profile)
  
  return profile.map((vol, i) => ({
    price: minPrice + (i + 0.5) * priceStep,
    volume: vol,
    width: (vol / maxVol) * 100,
  }))
}

// Stock comparison data
const stockList = [
  { symbol: "NABIL", name: "Nabil Bank", price: 1285, change: 1.34 },
  { symbol: "NMB", name: "NMB Bank", price: 380, change: 2.10 },
  { symbol: "HBL", name: "HBL Bank", price: 418, change: 2.96 },
  { symbol: "SCB", name: "Standard Chartered", price: 345, change: 1.25 },
  { symbol: "EBL", name: "Everest Bank", price: 1950, change: -1.27 },
  { symbol: "KBL", name: "Kushan Bitt", price: 425, change: 0.85 },
  { symbol: "GBIME", name: "Grameen", price: 310, change: 1.64 },
  { symbol: "BOK", name: "Bank of Kathmandu", price: 520, change: -0.45 },
]

// Timeframes
const timeframes = [
  { label: "1D", value: 1 },
  { label: "1W", value: 7 },
  { label: "1M", value: 30 },
  { label: "3M", value: 90 },
  { label: "6M", value: 180 },
  { label: "1Y", value: 365 },
  { label: "ALL", value: 730 },
]

// Drawing tools
const drawingTools = [
  { id: "trendline", name: "Trend Line", icon: TrendingUp },
  { id: "horizontal", name: "Horizontal Line", icon: LineChart },
  { id: "vertical", name: "Vertical Line", icon: Activity },
  { id: "fib", name: "Fibonacci", icon: Layers },
  { id: "rectangle", name: "Rectangle", icon: Grid },
  { id: "text", name: "Text", icon: Pencil },
  { id: "crosshair", name: "Crosshair", icon: Search },
  { id: "measure", name: "Measure", icon: Move },
]

export default function Dashboard() {
  const chartContainerRef = useRef(null)
  const chartRef = useRef(null)
  const candleSeriesRef = useRef(null)
  const volumeSeriesRef = useRef(null)
  const vwapSeriesRef = useRef(null)
  const bbSeriesRef = useRef(null)
  const volumeProfileSeriesRef = useRef(null)
  
  const [stockData, setStockData] = useState(() => generateStockData())
  const [selectedStock, setSelectedStock] = useState(stockList[0])
  const [selectedTimeframe, setSelectedTimeframe] = useState(365)
  const [activeDrawingTool, setActiveDrawingTool] = useState(null)
  const [showCompare, setShowCompare] = useState(false)
  const [compareStocks, setCompareStocks] = useState([])
  const [indicators, setIndicators] = useState({
    vwap: true,
    bollinger: true,
    volume: true,
    macd: false,
  })
  const [fullscreen, setFullscreen] = useState(false)
  const [chartType, setChartType] = useState("candles")
  const [searchTerm, setSearchTerm] = useState("")
  const [showIndicatorPanel, setShowIndicatorPanel] = useState(true)

  // Initialize chart
  useEffect(() => {
    if (!chartContainerRef.current) return

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#0a0a0f' },
        textColor: '#9ca3af',
      },
      grid: {
        vertLines: { color: '#1f2937' },
        horzLines: { color: '#1f2937' },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          color: '#6b7280',
          labelBackgroundColor: '#374151',
        },
        horzLine: {
          color: '#6b7280',
          labelBackgroundColor: '#374151',
        },
      },
      rightPriceScale: {
        borderColor: '#374151',
      },
      timeScale: {
        borderColor: '#374151',
        timeVisible: true,
      },
      width: chartContainerRef.current.clientWidth,
      height: fullscreen ? window.innerHeight - 60 : 500,
    })

    chartRef.current = chart

    // Candlestick series
    const candleSeries = chart.addCandlestickSeries({
      upColor: '#00c853',
      downColor: '#ef4444',
      borderUpColor: '#00c853',
      borderDownColor: '#ef4444',
      wickUpColor: '#00c853',
      wickDownColor: '#ef4444',
    })
    candleSeriesRef.current = candleSeries
    candleSeries.setData(stockData)

    // Volume histogram
    const volumeSeries = chart.addHistogramSeries({
      color: '#6b7280',
      priceFormat: { type: 'volume' },
      priceScaleId: '',
    })
    volumeSeries.priceScale().applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    })
    volumeSeriesRef.current = volumeSeries

    // VWAP
    const vwapData = calculateVWAP(stockData)
    const vwapSeries = chart.addLineSeries({
      color: '#f59e0b',
      lineWidth: 2,
      priceLineVisible: false,
    })
    vwapSeries.setData(vwapData)
    vwapSeriesRef.current = vwapSeries

    // Bollinger Bands
    const bbData = calculateBollingerBands(stockData)
    const bbSeries = chart.addLineSeries({
      color: '#8b5cf6',
      lineWidth: 1,
      priceLineVisible: false,
    })
    const bbUpper = bbData.map(d => ({ time: d.time, value: d.upper }))
    const bbMiddle = bbData.map(d => ({ time: d.time, value: d.middle }))
    const bbLower = bbData.map(d => ({ time: d.time, value: d.lower }))
    // For simplicity, using middle band
    bbSeries.setData(bbMiddle)
    bbSeriesRef.current = bbSeries

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth })
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chart.remove()
    }
  }, [])

  // Update data when stock/timeframe changes
  useEffect(() => {
    if (!candleSeriesRef.current) return
    
    const newData = generateStockData(selectedTimeframe, selectedStock.price)
    setStockData(newData)
    
    candleSeriesRef.current.setData(newData)
    
    if (volumeSeriesRef.current) {
      const volumeData = newData.map(d => ({
        time: d.time,
        value: d.volume,
        color: d.close >= d.open ? '#00c85380' : '#ef444480',
      }))
      volumeSeriesRef.current.setData(volumeData)
    }
    
    if (vwapSeriesRef.current && indicators.vwap) {
      const vwapData = calculateVWAP(newData)
      vwapSeriesRef.current.setData(vwapData)
    }

    if (bbSeriesRef.current && indicators.bollinger) {
      const bbData = calculateBollingerBands(newData)
      const bbMiddle = bbData.filter(d => d.middle !== null).map(d => ({ time: d.time, value: d.middle }))
      bbSeriesRef.current.setData(bbMiddle)
    }
  }, [selectedStock, selectedTimeframe, indicators])

  // Toggle indicator
  const toggleIndicator = (indicator) => {
    setIndicators(prev => ({ ...prev, [indicator]: !prev[indicator] }))
  }

  // Add stock to comparison
  const addToCompare = (stock) => {
    if (compareStocks.length < 3 && !compareStocks.find(s => s.symbol === stock.symbol)) {
      setCompareStocks([...compareStocks, stock])
    }
    setShowCompare(false)
    setSearchTerm("")
  }

  // Remove from comparison
  const removeFromCompare = (symbol) => {
    setCompareStocks(compareStocks.filter(s => s.symbol !== symbol))
  }

  // Get current price data
  const currentPrice = stockData[stockData.length - 1]
  const previousPrice = stockData[stockData.length - 2]
  const priceChange = currentPrice && previousPrice ? ((currentPrice.close - previousPrice.close) / previousPrice.close * 100).toFixed(2) : 0

  return (
    <div className={`min-h-screen bg-[#06060a] text-white ${fullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Header */}
      <div className="border-b border-white/5 bg-[#0a0a0f]/95 backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">Chart Dashboard</h1>
            <div className="flex items-center gap-2">
              <select 
                value={selectedStock.symbol}
                onChange={(e) => setSelectedStock(stockList.find(s => s.symbol === e.target.value) || stockList[0])}
                className="bg-[#1a1a24] border border-white/10 rounded-lg px-3 py-1.5 text-sm"
              >
                {stockList.map(s => (
                  <option key={s.symbol} value={s.symbol}>{s.symbol} - {s.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Timeframe buttons */}
          <div className="flex items-center gap-1 bg-[#1a1a24] rounded-lg p-1">
            {timeframes.map(tf => (
              <button
                key={tf.value}
                onClick={() => setSelectedTimeframe(tf.value)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                  selectedTimeframe === tf.value 
                    ? 'bg-[#00c853] text-black' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setFullscreen(!fullscreen)}
              className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white"
            >
              {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white">
              <Download className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Second row - Drawing tools & indicators */}
        <div className="flex items-center justify-between px-4 pb-3">
          {/* Drawing tools */}
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-500 mr-2">Tools:</span>
            {drawingTools.map(tool => (
              <button
                key={tool.id}
                onClick={() => setActiveDrawingTool(activeDrawingTool === tool.id ? null : tool.id)}
                className={`p-2 rounded-lg transition-all ${
                  activeDrawingTool === tool.id 
                    ? 'bg-[#00c853]/20 text-[#00c853]' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                title={tool.name}
              >
                <tool.icon className="w-4 h-4" />
              </button>
            ))}
          </div>

          {/* Chart type & indicators */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-[#1a1a24] rounded-lg p-1">
              <button
                onClick={() => setChartType("candles")}
                className={`p-1.5 rounded ${chartType === 'candles' ? 'bg-white/10' : ''}`}
                title="Candles"
              >
                <BarChart2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setChartType("line")}
                className={`p-1.5 rounded ${chartType === 'line' ? 'bg-white/10' : ''}`}
                title="Line"
              >
                <LineChart className="w-4 h-4" />
              </button>
              <button
                onClick={() => setChartType("area")}
                className={`p-1.5 rounded ${chartType === 'area' ? 'bg-white/10' : ''}`}
                title="Area"
              >
                <Activity className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => setShowIndicatorPanel(!showIndicatorPanel)}
              className={`p-2 rounded-lg ${showIndicatorPanel ? 'bg-[#00c853]/20 text-[#00c853]' : 'text-gray-400 hover:text-white'}`}
              title="Indicators"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Compare button */}
            <div className="relative">
              <button
                onClick={() => setShowCompare(!showCompare)}
                className="flex items-center gap-1 px-3 py-1.5 bg-[#1a1a24] rounded-lg text-sm text-gray-400 hover:text-white"
              >
                <Layers className="w-4 h-4" />
                Compare ({compareStocks.length})
              </button>
              {showCompare && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-[#1a1a24] rounded-xl border border-white/10 shadow-xl z-50">
                  <div className="p-2 border-b border-white/10">
                    <input
                      type="text"
                      placeholder="Search stocks..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    {stockList
                      .filter(s => s.symbol.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map(stock => (
                        <button
                          key={stock.symbol}
                          onClick={() => addToCompare(stock)}
                          className="w-full flex items-center justify-between px-3 py-2 hover:bg-white/5 text-left"
                        >
                          <div>
                            <div className="font-medium">{stock.symbol}</div>
                            <div className="text-xs text-gray-500">{stock.name}</div>
                          </div>
                          <div className={`text-sm ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {stock.change >= 0 ? '+' : ''}{stock.change}%
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Indicator toggles */}
        {showIndicatorPanel && (
          <div className="flex items-center gap-4 px-4 pb-3 border-t border-white/5 pt-3">
            <span className="text-xs text-gray-500">Indicators:</span>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={indicators.vwap}
                onChange={() => toggleIndicator('vwap')}
                className="w-4 h-4 rounded bg-[#1a1a24] border-white/10"
              />
              <span className="text-sm text-gray-300">VWAP</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={indicators.bollinger}
                onChange={() => toggleIndicator('bollinger')}
                className="w-4 h-4 rounded bg-[#1a1a24] border-white/10"
              />
              <span className="text-sm text-gray-300">Bollinger Bands</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={indicators.volume}
                onChange={() => toggleIndicator('volume')}
                className="w-4 h-4 rounded bg-[#1a1a24] border-white/10"
              />
              <span className="text-sm text-gray-300">Volume</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={indicators.macd}
                onChange={() => toggleIndicator('macd')}
                className="w-4 h-4 rounded bg-[#1a1a24] border-white/10"
              />
              <span className="text-sm text-gray-300">MACD</span>
            </label>
          </div>
        )}
      </div>

      {/* Price info bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#0a0a0f] border-b border-white/5">
        <div className="flex items-center gap-6">
          <div>
            <span className="text-2xl font-bold">Rs. {currentPrice?.close?.toFixed(2)}</span>
          </div>
          <div className={`flex items-center gap-1 ${Number(priceChange) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {Number(priceChange) >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            <span className="font-semibold">{priceChange}%</span>
          </div>
          <div className="text-sm text-gray-500">
            O: <span className="text-gray-300">{currentPrice?.open}</span>
            H: <span className="text-green-400">{currentPrice?.high}</span>
            L: <span className="text-red-400">{currentPrice?.low}</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>Vol: <span className="text-gray-300">{(currentPrice?.volume / 1000).toFixed(0)}K</span></span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {stockData[stockData.length - 1]?.time}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex">
        {/* Chart */}
        <div className="flex-1">
          <div ref={chartContainerRef} className="w-full" />
          
          {/* MACD Panel */}
          {indicators.macd && (
            <div className="h-32 border-t border-white/5">
              <div className="p-2 text-xs text-gray-500">MACD (12, 26, 9)</div>
              <div ref={useRef(null)} className="h-24" />
            </div>
          )}
        </div>

        {/* Comparison sidebar */}
        {compareStocks.length > 0 && (
          <div className="w-64 border-l border-white/5 bg-[#0a0a0f] p-3">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Compare Stocks
            </h3>
            <div className="space-y-2">
              {compareStocks.map(stock => (
                <div key={stock.symbol} className="bg-[#1a1a24] rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-semibold">{stock.symbol}</div>
                      <div className="text-xs text-gray-500">{stock.name}</div>
                    </div>
                    <button
                      onClick={() => removeFromCompare(stock.symbol)}
                      className="p-1 hover:bg-white/10 rounded"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="text-lg font-bold">Rs. {stock.price}</div>
                  <div className={`text-sm ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {stock.change >= 0 ? '+' : ''}{stock.change}%
                  </div>
                  {/* Mini sparkline placeholder */}
                  <div className="h-8 mt-2 flex items-end gap-0.5">
                    {Array(20).fill(0).map((_, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t ${stock.change >= 0 ? 'bg-green-500/50' : 'bg-red-500/50'}`}
                        style={{ height: `${20 + Math.random() * 80}%` }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Volume Profile Panel */}
      {indicators.volume && (
        <div className="border-t border-white/5 p-4 bg-[#0a0a0f]">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Volume Profile
          </h3>
          <div className="flex items-center gap-1 h-16">
            {(() => {
              const profile = calculateVolumeProfile(stockData)
              const maxWidth = Math.max(...profile.map(p => p.width))
              return profile.slice(0, 20).map((p, i) => (
                <div
                  key={i}
                  className="flex-1 bg-[#374151] rounded relative group cursor-pointer"
                  style={{ width: `${(p.width / maxWidth) * 100}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Rs. {p.price.toFixed(0)} - {(p.volume / 1000).toFixed(0)}K
                  </div>
                  {p.width > maxWidth * 0.5 && (
                    <div className="absolute inset-0 bg-[#00c853]/30 rounded" />
                  )}
                </div>
              ))
            })()}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>
      )}

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-4 p-4 border-t border-white/5">
        <div className="bg-[#1a1a24] rounded-xl p-4">
          <div className="text-xs text-gray-500 mb-1">VWAP</div>
          <div className="text-lg font-semibold text-[#f59e0b]">
            Rs. {calculateVWAP(stockData).slice(-1)[0]?.value.toFixed(2)}
          </div>
        </div>
        <div className="bg-[#1a1a24] rounded-xl p-4">
          <div className="text-xs text-gray-500 mb-1">Bollinger Upper</div>
          <div className="text-lg font-semibold text-purple-400">
            Rs. {calculateBollingerBands(stockData).slice(-1)[0]?.upper?.toFixed(2)}
          </div>
        </div>
        <div className="bg-[#1a1a24] rounded-xl p-4">
          <div className="text-xs text-gray-500 mb-1">Bollinger Lower</div>
          <div className="text-lg font-semibold text-purple-400">
            Rs. {calculateBollingerBands(stockData).slice(-1)[0]?.lower?.toFixed(2)}
          </div>
        </div>
        <div className="bg-[#1a1a24] rounded-xl p-4">
          <div className="text-xs text-gray-500 mb-1">MACD</div>
          <div className="text-lg font-semibold text-cyan-400">
            {(() => {
              const macd = calculateMACD(stockData)
              const val = macd.macd.slice(-1)[0]?.value || 0
              return val.toFixed(2)
            })()}
          </div>
        </div>
      </div>
    </div>
  )
}
