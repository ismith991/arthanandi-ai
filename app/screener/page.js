"use client"

import { useState, useMemo, useEffect } from "react"
import { motion } from "framer-motion"
import { Search, Filter, Download, Save, ChevronUp, ChevronDown, TrendingUp, Activity, DollarSign, X, RefreshCw } from "lucide-react"

function Sparkline({ data, width = 60, height = 24 }) {
  if (!data || data.length < 2) return null
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const points = data.map((v, i) => (i / (data.length - 1)) * width + "," + (height - ((v - min) / range) * height)).join(" ")
  const isPositive = data[data.length - 1] >= data[0]
  return <svg width={width} height={height}><polyline fill="none" stroke={isPositive ? "#4ade80" : "#ef4444"} strokeWidth="1.5" points={points}/></svg>
}

export default function ScreenerPage() {
  const [search, setSearch] = useState("")
  const [stocks] = useState([
    { symbol: "NABIL", name: "Nabil Bank", price: 1285, change: 1.34, pe: 18.5, eps: 69.45, mcap: 125000, sector: "Banking", vol: 245000, rsi: 65, macd: 12.5, adx: 28, atr: 35, hist: [1180,1200,1220,1210,1240,1260,1250,1270,1285], div: 2.8 },
    { symbol: "NMB", name: "NMB Bank", price: 380, change: 2.10, pe: 14.2, eps: 26.76, mcap: 85000, sector: "Banking", vol: 520000, rsi: 58, macd: 8.2, adx: 22, atr: 12, hist: [340,345,350,360,355,365,370,375,380], div: 3.2 },
    { symbol: "HBL", name: "HBL Bank", price: 418, change: 2.96, pe: 12.8, eps: 32.66, mcap: 156000, sector: "Banking", vol: 890000, rsi: 72, macd: 15.8, adx: 35, atr: 18, hist: [380,385,390,395,400,405,410,415,418], div: 4.1 },
    { symbol: "SCB", name: "Standard Chartered", price: 345, change: 1.25, pe: 16.5, eps: 20.91, mcap: 72000, sector: "Banking", vol: 180000, rsi: 55, macd: 5.2, adx: 18, atr: 8, hist: [320,325,330,335,340,342,344,346,345], div: 1.9 },
    { symbol: "EBL", name: "Everest Bank", price: 1950, change: -1.27, pe: 22.1, eps: 88.24, mcap: 98000, sector: "Banking", vol: 125000, rsi: 42, macd: -3.5, adx: 45, atr: 55, hist: [2050,2030,2010,2000,1990,1980,1970,1960,1950], div: 2.1 },
    { symbol: "NICA", name: "Nica Insurance", price: 890, change: 3.45, pe: 11.2, eps: 79.46, mcap: 45000, sector: "Insurance", vol: 95000, rsi: 68, macd: 9.8, adx: 30, atr: 22, hist: [820,835,850,860,870,875,880,885,890], div: 5.2 },
    { symbol: "NICL", name: "NIC Insurance", price: 425, change: -0.85, pe: 9.8, eps: 43.37, mcap: 28000, sector: "Insurance", vol: 42000, rsi: 38, macd: -2.1, adx: 38, atr: 15, hist: [445,440,435,432,430,428,426,424,425], div: 3.8 },
    { symbol: "CHCL", name: "Chilime Hydro", price: 520, change: 0.95, pe: 8.5, eps: 61.18, mcap: 32000, sector: "Hydropower", vol: 67000, rsi: 52, macd: 3.2, adx: 20, atr: 12, hist: [500,505,510,515,512,518,520,522,520], div: 6.5 },
    { symbol: "NHPC", name: "NHPC Hydropower", price: 285, change: -2.10, pe: 6.2, eps: 45.97, mcap: 18500, sector: "Hydropower", vol: 35000, rsi: 35, macd: -4.5, adx: 42, atr: 8, hist: [310,305,300,295,292,290,288,286,285], div: 4.8 },
    { symbol: "ACLBSL", name: "Apex Cement", price: 780, change: 4.20, pe: 25.5, eps: 30.59, mcap: 22000, sector: "Manufacturing", vol: 145000, rsi: 75, macd: 18.5, adx: 32, atr: 25, hist: [720,735,750,760,765,770,775,778,780], div: 1.2 },
    { symbol: "SHIVM", name: "Shivam Cements", price: 1420, change: 1.85, pe: 19.8, eps: 71.72, mcap: 48000, sector: "Manufacturing", vol: 210000, rsi: 62, macd: 11.2, adx: 26, atr: 35, hist: [1350,1370,1390,1400,1410,1415,1418,1420,1420], div: 1.8 },
    { symbol: "UPCL", name: "UNILEVER Nepal", price: 2850, change: 0.45, pe: 32.1, eps: 88.79, mcap: 165000, sector: "FMCG", vol: 32000, rsi: 48, macd: 1.5, adx: 15, atr: 45, hist: [2820,2830,2840,2845,2850,2852,2855,2848,2850], div: 2.5 },
    { symbol: "FNQ", name: "Fossil Mining", price: 185, change: -3.25, pe: 5.5, eps: 33.64, mcap: 8500, sector: "Mining", vol: 28000, rsi: 28, macd: -8.2, adx: 55, atr: 8, hist: [210,205,200,195,192,190,188,186,185], div: 0 },
    { symbol: "LEMF", name: "Laxmi Equity Fund", price: 14.2, change: 0.85, pe: 0, eps: 1.8, mcap: 12000, sector: "Mutual Fund", vol: 185000, rsi: 55, macd: 0.2, adx: 12, atr: 0.3, hist: [13.8,13.0,14.1,14.9,14.15,14.18,14.2,14.2,14.2], div: 8.2 },
  ])
  
  const [presets, setPresets] = useState(() => typeof window !== "undefined" ? JSON.parse(localStorage.getItem("screenerPresets") || "[]") : [])
  const [filters, setFilters] = useState({ peMin:"", peMax:"", rsiMin:"", rsiMax:"", macdMin:"", macdMax:"", adxMin:"", adxMax:"", atrMin:"", atrMax:"", sector:"" })
  const [showSave, setShowSave] = useState(false)
  const [presetName, setPresetName] = useState("")
  const [sort, setSort] = useState({ k:null, d:"asc" })
  const [qfilter, setQfilter] = useState(null)
  const [showFilters, setShowFilters] = useState(true)
  
  useEffect(() => localStorage.setItem("screenerPresets", JSON.stringify(presets)), [presets])
  
  const signal = (s) => {
    let sc = 0
    if (s.rsi>=30&&s.rsi<=70) sc+=1; else if(s.rsi>70) sc-=2; else if(s.rsi<30) sc+=3
    if (s.macd>0) sc+=2; else sc-=1
    if (s.adx>=25) sc+=2; else if(s.adx>=15) sc+=1
    if (s.change>0) sc+=1; else sc-=1
    if (sc>=5) return {s:"Strong Buy",c:"#00c853"}
    if (sc>=2) return {s:"Buy",c:"#4ade80"}
    if (sc>=-1) return {s:"Neutral",c:"#fbbf24"}
    if (sc>=-4) return {s:"Sell",c:"#f97316"}
    return {s:"Strong Sell",c:"#ef5350"}
  }
  
  const qfs = { topGainers: (s)=>s.change>0, mostActive: (s)=>s.vol>300000, undervalued:(s)=>s.pe>0&&s.pe<15, oversold:(s)=>s.rsi<30, overbought:(s)=>s.rsi>70, strongTrend:(s)=>s.adx>=25&&s.macd>0, highDividend:(s)=>s.div>3 }
  
  const filtered = useMemo(() => {
    let r = stocks
    if (search) r = r.filter(s => s.symbol.toLowerCase().includes(search.toLowerCase()) || s.name.toLowerCase().includes(search.toLowerCase()))
    if (qfilter && qfs[qfilter]) r = r.filter(qfs[qfilter])
    r = r.filter(s => { if (filters.peMin && s.pe<+filters.peMin) return false; if (filters.peMax && s.pe>+filters.peMax) return false; if (filters.rsiMin && s.rsi<+filters.rsiMin) return false; if (filters.rsiMax && s.rsi>+filters.rsiMax) return false; if (filters.macdMin && s.macd<+filters.macdMin) return false; if (filters.macdMax && s.macd>+filters.macdMax) return false; if (filters.adxMin && s.adx<+filters.adxMin) return false; if (filters.adxMax && s.adx>+filters.adxMax) return false; if (filters.atrMin && s.atr<+filters.atrMin) return false; if (filters.atrMax && s.atr>+filters.atrMax) return false; if (filters.sector && s.sector!==filters.sector) return false; return true })
    if (sort.k) r = [...r].sort((a,b) => { let av=typeof a[sort.k]==="string"?a[sort.k].toLowerCase():a[sort.k], bv=typeof b[sort.k]==="string"?b[sort.k].toLowerCase():b[sort.k]; return av<bv ? (sort.d==="asc"?-1:1) : av>bv ? (sort.d==="asc"?1:-1) : 0 })
    return r
  }, [stocks, filters, search, sort, qfilter])
  
  const expCSV = () => {
    const h = ["Symbol","Name","Price","Change%","PE","EPS","MktCap","Sector","Vol","RSI","MACD","ADX","ATR","Div"]
    const rs = filtered.map(s => [s.symbol,s.name,s.price,s.change.toFixed(2),s.pe,s.eps,s.mcap,s.sector,s.vol,s.rsi,s.macd,s.adx,s.atr,s.div].join(","))
    const csvContent = h.join(",") + "\n" + rs.join("\n")
    const blob = new Blob([csvContent], {type: "text/csv"})
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "stockscreener.csv"
    link.click()
    URL.revokeObjectURL(url)
  }
  
  const expJSON = () => {
    const jsonContent = JSON.stringify(filtered, null, 2)
    const blob = new Blob([jsonContent], {type: "application/json"})
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "stockscreener.json"
    link.click()
    URL.revokeObjectURL(url)
  }
  
  const saveP = () => { if(presetName.trim()){setPresets([...presets,{name:presetName.trim(),filters:{...filters}}]); setPresetName(""); setShowSave(false)}} 
  const delP = (i) => setPresets(presets.filter((_,x)=>x!==i))
  const apP = (p) => setFilters({...filters,...p.filters})
  const clr = () => {setFilters({peMin:"",peMax:"",rsiMin:"",rsiMax:"",macdMin:"",macdMax:"",adxMin:"",adxMax:"",atrMin:"",atrMax:"",sector:""}); setSearch(""); setQfilter(null); setSort({k:null,d:"asc"})}
  
  return <div className="min-h-screen bg-[#06060A] text-white p-4 md:p-6">
    <div className="max-w-[1800px] mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#00E676] to-[#00C853] bg-clip-text text-transparent">Stock Screener</h1>
        <div className="flex flex-wrap gap-2">
          <button onClick={()=>setShowFilters(!showFilters)} className={"px-4 py-2 rounded-xl flex items-center gap-2 "+(showFilters?"bg-[#00E676]/20 text-[#00E676]":"bg-[#1E1E28]")}><Filter className="w-4 h-4"/>Filters</button>
          <button onClick={clr} className="px-4 py-2 bg-[#1E1E28] rounded-xl"><RefreshCw className="w-4 h-4 inline mr-2"/>Clear</button>
          <button onClick={()=>setShowSave(true)} className="px-4 py-2 bg-[#1E1E28] rounded-xl"><Save className="w-4 h-4 inline mr-2"/>Save</button>
          <div className="relative group inline-block">
            <button className="px-4 py-2 bg-[#00E676]/10 text-[#00E676] rounded-xl"><Download className="w-4 h-4 inline mr-2"/>Export</button>
            <div className="absolute right-0 top-full mt-2 bg-[#1E1E28] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 min-w-[140px]">
              <button onClick={expCSV} className="w-full px-4 py-2 text-left hover:bg-[#2a2a3a] rounded-t-xl">CSV</button>
              <button onClick={expJSON} className="w-full px-4 py-2 text-left hover:bg-[#2a2a3a] rounded-b-xl">JSON</button>
            </div>
          </div>
        </div>
      </header>
      
      <div className="mb-4 flex flex-wrap gap-2">
        {["topGainers","mostActive","undervalued","oversold","overbought","strongTrend","highDividend"].map(f=>(
          <button key={f} onClick={()=>setQfilter(qfilter===f?null:f)} className={"px-3 py-1.5 rounded-lg text-sm "+(qfilter===f?"bg-green-500/20 text-green-400 border border-green-500/30":"bg-[#1E1E28]")}>{f.replace(/([A-Z])/g," $1").trim()}</button>
        ))}
      </div>
      
      <div className="mb-4 relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..." className="w-full pl-10 pr-4 py-2.5 bg-[#161b22] border border-[#30363d] rounded-xl text-sm"/></div>
      
      {showFilters && <div className="mb-4 bg-[#0d1117] rounded-xl p-4 border border-[#30363d]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div><label className="text-xs text-gray-500">P/E</label><div className="flex gap-1"><input value={filters.peMin} onChange={e=>setFilters({...filters,peMin:e.target.value})} placeholder="Min" className="w-full p-2 bg-[#161b22] border rounded text-xs"/><input value={filters.peMax} onChange={e=>setFilters({...filters,peMax:e.target.value})} placeholder="Max" className="w-full p-2 bg-[#161b22] border rounded text-xs"/></div></div>
          <div><label className="text-xs text-gray-500">RSI</label><div className="flex gap-1"><input value={filters.rsiMin} onChange={e=>setFilters({...filters,rsiMin:e.target.value})} placeholder="Min" className="w-full p-2 bg-[#161b22] border rounded text-xs"/><input value={filters.rsiMax} onChange={e=>setFilters({...filters,rsiMax:e.target.value})} placeholder="Max" className="w-full p-2 bg-[#161b22] border rounded text-xs"/></div></div>
          <div><label className="text-xs text-gray-500">MACD</label><div className="flex gap-1"><input value={filters.macdMin} onChange={e=>setFilters({...filters,macdMin:e.target.value})} placeholder="Min" className="w-full p-2 bg-[#161b22] border rounded text-xs"/><input value={filters.macdMax} onChange={e=>setFilters({...filters,macdMax:e.target.value})} placeholder="Max" className="w-full p-2 bg-[#161b22] border rounded text-xs"/></div></div>
          <div><label className="text-xs text-gray-500">ADX</label><div className="flex gap-1"><input value={filters.adxMin} onChange={e=>setFilters({...filters,adxMin:e.target.value})} placeholder="Min" className="w-full p-2 bg-[#161b22] border rounded text-xs"/><input value={filters.adxMax} onChange={e=>setFilters({...filters,adxMax:e.target.value})} placeholder="Max" className="w-full p-2 bg-[#161b22] border rounded text-xs"/></div></div>
          <div><label className="text-xs text-gray-500">ATR</label><div className="flex gap-1"><input value={filters.atrMin} onChange={e=>setFilters({...filters,atrMin:e.target.value})} placeholder="Min" className="w-full p-2 bg-[#161b22] border rounded text-xs"/><input value={filters.atrMax} onChange={e=>setFilters({...filters,atrMax:e.target.value})} placeholder="Max" className="w-full p-2 bg-[#161b22] border rounded text-xs"/></div></div>
          <div><label className="text-xs text-gray-500">Sector</label><select value={filters.sector} onChange={e=>setFilters({...filters,sector:e.target.value})} className="w-full p-2 bg-[#161b22] border rounded text-xs"><option value="">All</option>{["Banking","Insurance","Hydropower","Manufacturing","FMCG","Mining","Mutual Fund"].map(s=><option key={s} value={s}>{s}</option>)}</select></div>
        </div>
      </div>}
      
      {presets.length>0 && <div className="mb-4 flex flex-wrap gap-2">{presets.map((p,i)=><button key={i} onClick={()=>apP(p)} className="px-3 py-1 bg-[#1E1E28] rounded text-xs">{p.name}</button>)}</div>}
      
      <div className="mb-3 text-sm text-gray-400">Showing {filtered.length} of {stocks.length}</div>
      
      <div className="overflow-x-auto rounded-xl border border-[#30363d] bg-[#0d1117]">
        <table className="w-full min-w-[1000px]">
          <thead><tr className="bg-[#161b22] border-b border-[#30363d]">
            <th className="p-3 text-left text-xs text-gray-400 cursor-pointer" onClick={()=>setSort({k:"symbol",d:sort.k==="symbol"&&sort.d==="asc"?"desc":"asc"})}>Symbol</th>
            <th className="p-3 text-left text-xs text-gray-400 cursor-pointer" onClick={()=>setSort({k:"price",d:sort.k==="price"&&sort.d==="asc"?"desc":"asc"})}>Price</th>
            <th className="p-3 text-left text-xs text-gray-400 cursor-pointer" onClick={()=>setSort({k:"change",d:sort.k==="change"&&sort.d==="asc"?"desc":"asc"})}>%</th>
            <th className="p-3 text-left text-xs text-gray-400">Chart</th>
            <th className="p-3 text-left text-xs text-gray-400 cursor-pointer" onClick={()=>setSort({k:"pe",d:sort.k==="pe"&&sort.d==="asc"?"desc":"asc"})}>P/E</th>
            <th className="p-3 text-left text-xs text-gray-400 cursor-pointer" onClick={()=>setSort({k:"rsi",d:sort.k==="rsi"&&sort.d==="asc"?"desc":"asc"})}>RSI</th>
            <th className="p-3 text-left text-xs text-gray-400 cursor-pointer" onClick={()=>setSort({k:"macd",d:sort.k==="macd"&&sort.d==="asc"?"desc":"asc"})}>MACD</th>
            <th className="p-3 text-left text-xs text-gray-400 cursor-pointer" onClick={()=>setSort({k:"adx",d:sort.k==="adx"&&sort.d==="asc"?"desc":"asc"})}>ADX</th>
            <th className="p-3 text-left text-xs text-gray-400 cursor-pointer" onClick={()=>setSort({k:"atr",d:sort.k==="atr"&&sort.d==="asc"?"desc":"asc"})}>ATR</th>
            <th className="p-3 text-left text-xs text-gray-400 cursor-pointer" onClick={()=>setSort({k:"div",d:sort.k==="div"&&sort.d==="asc"?"desc":"asc"})}>Div%</th>
            <th className="p-3 text-left text-xs text-gray-400">Signal</th>
          </tr></thead>
          <tbody>{filtered.map(s => { const sig=signal(s); return <tr key={s.symbol} className="border-b border-white/5 hover:bg-white/5">
            <td className="p-3"><div className="font-semibold">{s.symbol}</div><div className="text-xs text-gray-500">{s.name}</div></td>
            <td className="p-3 font-semibold">Rs.{s.price}</td>
            <td className={"p-3 "+(s.change>=0?"text-green-400":"text-red-400")}>{s.change>0?"+":""}{s.change.toFixed(2)}%</td>
            <td className="p-3"><Sparkline data={s.hist}/></td>
            <td className="p-3 text-gray-400">{s.pe||"-"}</td>
            <td className={"p-3 "+((s.rsi<30?"text-green-400":s.rsi>70?"text-red-400":"text-yellow-400"))}>{s.rsi}</td>
            <td className={"p-3 "+(s.macd>=0?"text-green-400":"text-red-400")}>{s.macd}</td>
            <td className="p-3 text-gray-400">{s.adx}</td>
            <td className="p-3 text-gray-400">{s.atr}</td>
            <td className="p-3 text-gray-400">{s.div}</td>
            <td className="p-3"><span style={{color:sig.c}} className="px-2 py-1 rounded text-xs font-medium">{sig.s}</span></td>
          </tr>})}</tbody>
        </table>
      </div>
    </div>
  </div>
}
