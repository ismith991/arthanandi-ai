"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, PieChart as PieChartIcon, Plus, PieChart, X, ArrowUpRight, 
  ArrowDownRight, RefreshCw, Wallet, BarChart3, Brain, Search, Bell, Menu, 
  Trash2, Upload, Download
} from "lucide-react";
import { createChart, ColorType, CrosshairMode } from "lightweight-charts";

const mockHoldings = [
  { id: 1, symbol: "NABIL", name: "Nabil Bank Ltd", sector: "Commercial Banks", shares: 150, avgCost: 1150, currentPrice: 1285 },
  { id: 2, symbol: "HBL", name: "Himalayan Bank", sector: "Commercial Banks", shares: 200, avgCost: 380, currentPrice: 418 },
  { id: 3, symbol: "NMB", name: "NMB Bank Ltd", sector: "Commercial Banks", shares: 100, avgCost: 320, currentPrice: 345 },
  { id: 4, symbol: "NHPC", name: "National Hydropower", sector: "Hydropower", shares: 500, avgCost: 52, currentPrice: 62 },
  { id: 5, symbol: "AKPL", name: "Arun Kabeli Power", sector: "Hydropower", shares: 300, avgCost: 145, currentPrice: 178 },
  { id: 6, symbol: "GBIME", name: "Grameen Bikas", sector: "Development Banks", shares: 250, avgCost: 275, currentPrice: 310 },
];

const mockTransactions = [
  { id: 1, type: "BUY", symbol: "NABIL", shares: 50, price: 1180, total: 59000, date: "2024-12-05" },
  { id: 2, type: "SELL", symbol: "HBL", shares: 25, price: 410, total: 10250, date: "2024-12-03" },
  { id: 3, type: "BUY", symbol: "NHPC", shares: 100, price: 58, total: 5800, date: "2024-11-28" },
  { id: 4, type: "BUY", symbol: "NMB", shares: 50, price: 335, total: 16750, date: "2024-11-20" },
];

const sectorColors: Record<string, string> = {
  "Commercial Banks": "#00ddff",
  "Development Banks": "#ff0022",
  "Hydropower": "#00ff99",
  "Insurance": "#ffaa00",
  "Hotels": "#aa00ff",
};

const generateData = (days: number) => {
  const data = [];
  let value = 450000;
  const now = new Date();
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    value = Math.max(400000, value + (Math.random() - 0.48) * 8000);
    data.push({ time: Math.floor(date.getTime() / 1000), value: Math.round(value) });
  }
  return data;
};

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navLinks = [
    { name: "Markets", href: "/", icon: BarChart3 },
    { name: "Portfolio", href: "/portfolio", icon: PieChartIcon },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled ? "bg-[#0a0a0f]/95 backdrop-blur border-b border-white/5" : ""}`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-black" />
          </div>
          <span className="font-bold text-xl text-white">Arthanandi</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className={`px-4 py-2 rounded-lg flex items-center gap-2 ${link.name === "Portfolio" ? "text-white bg-white/10" : "text-gray-300 hover:text-white hover:bg-white/5"}`}>
              <link.icon className="w-4 h-4" />
              {link.name}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-lg hover:bg-white/5 text-gray-400"><Search className="w-5 h-5" /></button>
          <button className="p-2 rounded-lg hover:bg-white/5 text-gray-400 relative"><Bell className="w-5 h-5" /><span className="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full"></span></button>
        </div>
      </div>
    </nav>
  );
}

function AddModal({ isOpen, onClose, onAdd }: { isOpen: boolean; onClose: () => void; onAdd: (h: any) => void }) {
  const [form, setForm] = useState({ symbol: "", shares: "", cost: "", price: "", sector: "Commercial Banks" });
  if (!isOpen) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ id: Date.now(), symbol: form.symbol.toUpperCase(), name: form.symbol.toUpperCase() + " Ltd", sector: form.sector, shares: parseInt(form.shares), avgCost: parseFloat(form.cost), currentPrice: parseFloat(form.price) });
    setForm({ symbol: "", shares: "", cost: "", price: "", sector: "Commercial Banks" });
    onClose();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-[#12121a] rounded-2xl border border-white/10 w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white">Add Holding</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input type="text" placeholder="Symbol (e.g. NABIL)" value={form.symbol} onChange={e => setForm({...form, symbol: e.target.value})} className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-3 text-white" required />
          <div className="grid grid-cols-2 gap-4">
            <input type="number" placeholder="Shares" value={form.shares} onChange={e => setForm({...form, shares: e.target.value})} className="bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-3 text-white" required />
            <select value={form.sector} onChange={e => setForm({...form, sector: e.target.value})} className="bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-3 text-white">
              {Object.keys(sectorColors).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input type="number" placeholder="Avg Cost (Rs)" value={form.cost} onChange={e => setForm({...form, cost: e.target.value})} className="bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-3 text-white" required />
            <input type="number" placeholder="Current Price (Rs)" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-3 text-white" required />
          </div>
          <button type="submit" className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg text-black font-semibold">Add Holding</button>
        </form>
      </motion.div>
    </motion.div>
  );
}

function SectorPieChart({ holdings }: { holdings: typeof mockHoldings }) {
  const data = useMemo(() => {
    const sectors: Record<string, number> = {};
    holdings.forEach(h => { sectors[h.sector] = (sectors[h.sector] || 0) + h.shares * h.currentPrice; });
    return Object.entries(sectors);
  }, [holdings]);
  const total = data.reduce((a, [,v]) => a + v, 0);
  const slices = useMemo(() => { let angle = 0; return data.map(([s, v]) => { const a = (v/total)*360; const start = angle; angle += a; return { sector: s, value: v, start, angle: a }; }); }, [data, total]);

  const arc = (start: number, end: number) => {
    const r = 80, s = { x: 100+r*Math.cos((start-90)*Math.PI/180), y: 100+r*Math.sin((start-90)*Math.PI/180) };
    const e = { x: 100+r*Math.cos((end-90)*Math.PI/180), y: 100+r*Math.sin((end-90)*Math.PI/180) };
    return `M100,100 L${s.x},${s.y} A${r},${r} 0 ${end-start>180?1:0},1 ${e.x},${e.y}Z`;
  };

  return (
    <div className="bg-[#12121a] rounded-2xl border border-white/5 p-6">
      <h3 className="text-lg font-semibold text-white mb-6">Sector Allocation</h3>
      <div className="flex items-center gap-6">
        <div className="relative w-48 h-48">
          <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
            {slices.map(s => <path key={s.sector} d={arc(s.start, s.start+s.angle)} fill={sectorColors[s.sector]||"#888"} />)}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center"><div className="text-2xl font-bold text-white">{(total/100000).toFixed(1)}L</div><div className="text-xs text-gray-500">Value</div></div>
          </div>
        </div>
        <div className="flex-1 space-y-2">
          {data.map(([s, v]) => (
            <div key={s} className="flex justify-between"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{background:sectorColors[s]||"#888"}}></div><span className="text-sm text-gray-300">{s}</span></div><span className="text-sm text-white">{((v/total)*100).toFixed(1)}%</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PerformanceChart({ range }: { range: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const chartRef = useRef<any>(null);
  const map: Record<string, number> = { "1D":1, "1W":7, "1M":30, "3M":90, "YTD":300 };
  const data = generateData(map[range] || 30);

  useEffect(() => {
    if (!ref.current || chartRef.current) return;
    const chart = createChart(ref.current, { layout: { background: {type:ColorType.Solid,color:"transparent"}, textColor:"#6b7280" }, grid: {vertLines:{color:"rgba(255,255,255,0.05)"}, horzLines:{color:"rgba(255,255,255,0.05)"}}, width: ref.current.clientWidth, height: 300, crosshair:{mode:CrosshairMode.Normal}, rightPriceScale:{borderColor:"rgba(255,255,255,0.1)"}, timeScale:{borderColor:"rgba(255,255,255,0.1)"}});
    const s = chart.addAreaSeries({ topColor:"rgba(0,221,255,0.3)", bottomColor:"rgba(0,221,255,0.05)", lineColor:"#00ddff", lineWidth:2 });
    s.setData(data);
    chart.timeScale().fitContent();
    chartRef.current = chart;
    const resize = () => chart.applyOptions({width: ref.current!.clientWidth});
    window.addEventListener("resize", resize);
    return () => { window.removeEventListener("resize", resize); chart.remove(); };
  }, [range]);

  return <div className="bg-[#12121a] rounded-2xl border border-white/5 p-6"><h3 className="text-lg font-semibold text-white mb-4">Performance</h3><div ref={ref} className="h-[300px]" /></div>;
}

function Holdings({ holdings, onRemove }: { holdings: typeof mockHoldings; onRemove: (id: number) => void }) {
  const total = holdings.reduce((a,h) => a + h.shares*h.currentPrice, 0);
  return (
    <div className="bg-[#12121a] rounded-2xl border border-white/5 overflow-hidden">
      <div className="p-6 border-b border-white/5"><h3 className="text-lg font-semibold text-white">Holdings</h3></div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead><tr className="border-b border-white/5 text-xs text-gray-500 uppercase"><th className="text-left px-6 py-4">Symbol</th><th className="text-right px-6 py-4">Shares</th><th className="text-right px-6 py-4">Value</th><th className="text-right px-6 py-4">P&amp;L</th><th className="text-right px-6 py-4">%</th><th className="text-right px-6 py-4"></th></tr></thead>
          <tbody className="divide-y divide-white/5">
            {holdings.map(h => { const val = h.shares*h.currentPrice; const cost = h.shares*h.avgCost; const pnl = val-cost; const pct = (pnl/cost)*100; const pos = pnl>=0; return (
              <tr key={h.id} className="hover:bg-white/5">
                <td className="px-6 py-4"><div className="font-semibold text-white">{h.symbol}</div><div className="text-xs text-gray-500">{h.name}</div></td>
                <td className="text-right px-6 py-4 text-white">{h.shares}</td>
                <td className="text-right px-6 py-4 text-white font-semibold">Rs.{val.toLocaleString()}</td>
                <td className={`text-right px-6 py-4 ${pos?"text-emerald-400":"text-red-400"}`}>{pos?"+":""}Rs.{pnl.toLocaleString()}</td>
                <td className={`text-right px-6 py-4 ${pos?"text-emerald-400":"text-red-400"}`}>{pos?"+":""}{pct.toFixed(2)}%</td>
                <td className="text-right px-6 py-4"><button onClick={() => onRemove(h.id)} className="p-2 hover:bg-red-500/20 rounded text-gray-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button></td>
              </tr>
            );})}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Transactions({ txs }: { txs: typeof mockTransactions }) {
  return (
    <div className="bg-[#12121a] rounded-2xl border border-white/5 overflow-hidden">
      <div className="p-6 border-b border-white/5"><h3 className="text-lg font-semibold text-white">Transactions</h3></div>
      <div className="divide-y divide-white/5 max-h-[300px] overflow-y-auto">
        {txs.map(tx => (
          <div key={tx.id} className="px-6 py-4 flex justify-between items-center hover:bg-white/5">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${tx.type==="BUY"?"bg-emerald-500/20":"bg-red-500/20"}`}>
                {tx.type==="BUY"?<ArrowDownRight className="w-5 h-5 text-emerald-400"/>:<ArrowUpRight className="w-5 h-5 text-red-400"/>}
              </div>
              <div><div className="flex items-center gap-2"><span className="font-semibold text-white">{tx.symbol}</span><span className={`text-xs px-2 py-0.5 rounded ${tx.type==="BUY"?"bg-emerald-500/20 text-emerald-400":"bg-red-500/20 text-red-400"}`}>{tx.type}</span></div><div className="text-xs text-gray-500">{tx.shares} @ Rs.{tx.price}</div></div>
            </div>
            <div className="text-right"><div className={`${tx.type==="BUY"?"text-red-400":"text-emerald-400"} font-semibold`}>{tx.type==="BUY"?"-":"+"}Rs.{tx.total.toLocaleString()}</div><div className="text-xs text-gray-500">{tx.date}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const [holdings, setHoldings] = useState(mockHoldings);
  const [range, setRange] = useState("1M");
  const [modal, setModal] = useState(false);
  const ranges = ["1D", "1W", "1M", "3M", "YTD"];
  const m = useMemo(() => { const v = holdings.reduce((a,h)=>a+h.shares*h.currentPrice,0); const c = holdings.reduce((a,h)=>a+h.shares*h.avgCost,0); const p = v-c; return { v, p, pct: (p/c)*100, day: v*(Math.random()*0.04-0.02) }; }, [holdings]);

  return (
    <div className="min-h-screen bg-[#06060a] text-white">
      <Navbar />
      <section className="pt-24 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div><h1 className="text-3xl font-bold">My Portfolio</h1><p className="text-gray-400">Track your investments</p></div>
            <div className="flex gap-3">
              <button onClick={() => setModal(true)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg text-black font-semibold"><Plus className="w-4 h-4"/>Add</button>
              <button className="p-2 hover:bg-white/5 rounded-lg text-gray-400"><RefreshCw className="w-5 h-5"/></button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-[#12121a] rounded-2xl p-5 border border-white/5"><div className="flex items-center gap-2 mb-2 text-gray-400 text-sm"><Wallet className="w-4 h-4"/>Total Value</div><div className="text-3xl font-bold">Rs.{m.v.toLocaleString()}</div></div>
            <div className="bg-[#12121a] rounded-2xl p-5 border border-white/5"><div className="flex items-center gap-2 mb-2 text-gray-400 text-sm"><TrendingUp className="w-4 h-4"/>Total P&amp;L</div><div className={`text-3xl font-bold ${m.p>=0?"text-emerald-400":"text-red-400"}`}>{m.p>=0?"+":""}Rs.{m.p.toLocaleString()}</div><div className={`text-sm ${m.p>=0?"text-emerald-400":"text-red-400"}`}>{m.p>=0?"+":""}{m.pct.toFixed(2)}%</div></div>
            <div className="bg-[#12121a] rounded-2xl p-5 border border-white/5"><div className="flex items-center gap-2 mb-2 text-gray-400 text-sm"><BarChart3 className="w-4 h-4"/>Today</div><div className={`text-3xl font-bold ${m.day>=0?"text-emerald-400":"text-red-400"}`}>{m.day>=0?"+":""}Rs.{Math.abs(m.day).toFixed(0)}</div></div>
            <div className="bg-[#12121a] rounded-2xl p-5 border border-white/5"><div className="flex items-center gap-2 mb-2 text-gray-400 text-sm"><PieChart className="w-4 h-4"/>Holdings</div><div className="text-3xl font-bold">{holdings.length}</div></div>
          </div>

          <div className="flex gap-2 mb-4">{ranges.map(r => <button key={r} onClick={() => setRange(r)} className={`px-4 py-2 rounded-lg text-sm font-medium ${range===r?"bg-emerald-500 text-black":"bg-[#12121a] text-gray-400 border border-white/5"}`}>{r}</button>)}</div>

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2"><PerformanceChart range={range} /></div>
            <div><SectorPieChart holdings={holdings} /></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Holdings holdings={holdings} onRemove={id => setHoldings(h => h.filter(x => x.id !== id))} />
            <Transactions txs={mockTransactions} />
          </div>
        </div>
      </section>
      <AddModal isOpen={modal} onClose={() => setModal(false)} onAdd={h => setHoldings(x => [...x, h])} />
    </div>
  );
}
