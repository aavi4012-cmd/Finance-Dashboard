import { useFinance } from "./hooks/useFinance"
import Layout from "./components/layout/Layout"
import Dashboard from "./pages/Dashboard"
import TransactionTable from "./components/table/TransactionTable"
import Insights from "./components/Insights"
import { motion, AnimatePresence } from "framer-motion"
import { Radio, CreditCard, ShieldCheck, Settings as SettingsIcon, User, Moon, Sun, Bell, Lock, Globe } from "lucide-react"
import { useState } from "react"

const SettingsView = () => {
  const [darkMode, setDarkMode] = useState(true)
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-10 max-w-4xl mx-auto w-full pt-10">
      <div className="flex flex-col gap-4 border-b border-white/5 pb-8">
        <h2 className="text-5xl font-black italic uppercase text-white tracking-widest drop-shadow-glow">System <span className="text-brand-primary">Config</span></h2>
        <p className="text-[11px] font-black uppercase text-gray-500 tracking-[0.4em] italic shadow-inner">Operational Parameters & Personal Identity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-10 flex flex-col gap-8 shadow-premium border border-white/5 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-widest text-gray-400 italic">Interface Mode</span>
            <button onClick={() => setDarkMode(!darkMode)} className={`w-20 h-10 rounded-full p-1.5 transition-all duration-500 flex items-center ${darkMode ? 'bg-brand-primary shadow-glow justify-end' : 'bg-gray-800 justify-start'}`}>
              <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-dark-950 font-black">
                {darkMode ? <Moon size={14} /> : <Sun size={14} />}
              </div>
            </button>
          </div>
          <p className="text-[10px] uppercase font-black text-gray-600 tracking-[0.2em] italic">Toggle between High-Tide Dark and Terminal Light protocols.</p>
        </div>

        <div className="glass p-10 flex flex-col gap-8 shadow-premium border border-white/5 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-widest text-gray-400 italic">Security Guard</span>
            <ShieldCheck size={24} className="text-brand-primary" />
          </div>
          <p className="text-[10px] uppercase font-black text-gray-600 tracking-[0.2em] italic">Biometric identification required for ledger mutation.</p>
        </div>
      </div>

      <div className="glass p-10 flex flex-col gap-10 shadow-premium border border-white/5 relative overflow-hidden">
        <span className="text-xs font-black uppercase tracking-widest text-gray-400 italic border-b border-white/5 pb-6">Identity Registry</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[
            { label: 'Session Name', value: 'Mendrani Avinash', icon: <User size={16} /> },
            { label: 'Email Protocol', value: 'aavi4@financeos.io', icon: <Globe size={16} /> },
            { label: 'Security Role', value: 'Administrative Core', icon: <Lock size={16} /> },
            { label: 'Alerting Feed', value: 'Active / Critical Only', icon: <Bell size={16} /> }
          ].map(item => (
            <div key={item.label} className="flex flex-col gap-3 group">
              <span className="text-[9px] font-black uppercase text-gray-700 tracking-[0.2em] italic group-hover:text-brand-primary transition-colors">{item.label}</span>
              <div className="px-6 py-4 bg-white/5 rounded-xl border border-white/5 text-[11px] font-black text-white italic uppercase tracking-widest shadow-inner group-hover:border-brand-primary/20 transition-all flex items-center gap-4">
                <span className="text-gray-600">{item.icon}</span>
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const EquityView = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-12 max-w-6xl mx-auto w-full pt-10">
      <div className="flex flex-col gap-4 border-b border-white/5 pb-8">
        <h2 className="text-5xl font-black italic uppercase text-white tracking-widest drop-shadow-glow">Asset <span className="text-brand-primary">Equity</span></h2>
        <p className="text-[11px] font-black uppercase text-gray-500 tracking-[0.4em] italic shadow-inner">Portfolio Velocity & Capital Distribution</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-12 flex flex-col gap-8 shadow-premium border border-white/5 min-h-[400px] justify-center items-center">
            <CreditCard size={80} className="text-brand-primary mb-6 animate-float" />
            <span className="text-3xl font-black italic uppercase text-white tracking-tighter">Node Distribution</span>
            <p className="text-[10px] uppercase font-black text-gray-600 tracking-[0.5em] italic">Real-time asset mapping in progress...</p>
        </div>
        <div className="glass p-12 flex flex-col gap-8 shadow-premium border border-white/5 min-h-[400px] justify-center items-center">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}>
              <Zap size={60} className="text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
            </motion.div>
            <span className="text-3xl font-black italic uppercase text-white tracking-tighter">Yield Velocity</span>
            <p className="text-[10px] uppercase font-black text-gray-600 tracking-[0.5em] italic">Calculating exponential growth factors...</p>
        </div>
      </div>
    </motion.div>
)

const StreamView = () => {
  const { transactions } = useFinance()
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-10 max-w-4xl mx-auto w-full pt-10">
      <div className="flex flex-col gap-4 border-b border-white/5 pb-8">
        <h2 className="text-5xl font-black italic uppercase text-white tracking-widest drop-shadow-glow">Telemetry <span className="text-brand-primary">Stream</span></h2>
        <p className="text-[11px] font-black uppercase text-gray-500 tracking-[0.4em] italic shadow-inner">Real-time Activity Feed & Log Flux</p>
      </div>
      <div className="flex flex-col gap-4">
        {transactions.slice(0, 8).map((tx, i) => (
          <motion.div key={tx.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="glass p-6 flex items-center justify-between border border-white/5 hover:border-brand-primary/20 hover:scale-[1.02] transition-all group cursor-default shadow-premium">
            <div className="flex items-center gap-6">
              <div className={`p-4 rounded-xl shadow-inner ${tx.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'} group-hover:rotate-12 transition-transform`}>
                <Radio size={20} className="animate-pulse" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-black uppercase tracking-widest text-white italic group-hover:text-brand-primary transition-colors">{tx.category} Session Ingested</span>
                <span className="text-[9px] font-black text-gray-600 tracking-[0.2em] italic uppercase shadow-inner">{tx.date} &bull; SECURE NODES ACTIVATED</span>
              </div>
            </div>
            <span className={`text-sm font-black italic uppercase tracking-tighter ${tx.type === 'income' ? 'text-emerald-500' : 'text-rose-500'} tabular-nums drop-shadow-glow`}>
              {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default function App() {
  const { currentView } = useFinance()
  
  const renderView = () => {
    switch (currentView) {
      case "Dashboard": return <Dashboard />
      case "Registry": return <TransactionTable />
      case "Insights": return <Insights />
      case "Settings": return <SettingsView />
      case "Equity": return <EquityView />
      case "Stream": return <StreamView />
      default: return <Dashboard />
    }
  }

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <motion.div key={currentView} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.5, ease: 'circOut' }}>
          {renderView()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  )
}
