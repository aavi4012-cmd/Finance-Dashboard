import { useState, useContext, useEffect } from "react"
import { FinanceContext } from "../../context/FinanceContext"
import { motion, AnimatePresence } from "framer-motion"
import { X, Check, ArrowDownCircle, ArrowUpCircle, Database, Zap, ShieldCheck, Box, Activity, ChevronRight } from "lucide-react"

export default function TransactionForm({ editData, onSave }) {
    
    const { addTransaction, updateTransaction } = useContext(FinanceContext)
    const [form, setForm] = useState({
        date: new Date().toISOString().split('T')[0],
        category: "",
        type: "expense",
        amount: "",
        description: ""
    })

    useEffect(() => {
        if (editData) setForm(editData)
    }, [editData])

    const handleSubmit = (e) => {
        e.preventDefault()
        const tx = { ...form, amount: parseFloat(form.amount) }
        if (editData) updateTransaction(tx)
        else addTransaction(tx)
        onSave()
    }

    const categories = ["Salary", "Food", "Transport", "Shopping", "Rent", "Entertainment", "Utilities", "Freelance", "Investment", "Health", "Gift"]

    return (
        <form onSubmit={handleSubmit} className="glass premium-card p-10 sm:p-14 bg-dark-950/60 rounded-[44px] shadow-5xl w-full border border-white/[0.1] flex flex-col gap-12 relative overflow-hidden backdrop-blur-[100px] border-t border-white/20">
            {/* AMBIENT LIGHTING ENHANCEMENT */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary/10 blur-[150px] rounded-full translate-x-40 -translate-y-40 opacity-40 animate-pulse-slow" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/5 blur-[120px] rounded-full -translate-x-32 translate-y-32 opacity-30" />

            <div className="flex justify-between items-start z-10 border-b border-white/[0.05] pb-10">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 bg-brand-primary rounded-full shadow-[0_0_15px_rgba(79,70,229,0.8)] animate-pulse" />
                      <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.4em] italic shadow-inner">Command Interface: Ledger Mutation</span>
                    </div>
                    <h2 className="text-4xl font-extrabold text-white tracking-tighter sm:text-6xl uppercase italic leading-[0.8]">
                        {editData ? "Refine" : "Log Flux"} <span className="text-brand-primary italic opacity-70">Sequence</span>
                    </h2>
                </div>
                <div className="hidden sm:flex p-5 rounded-[22px] bg-white/[0.03] border border-white/[0.05] text-brand-primary shadow-4xl rotate-3 scale-110 active:rotate-0 transition-transform">
                  <Database size={40} strokeWidth={2} />
                </div>
            </div>
            
            <div className="flex flex-col gap-10 z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    <div className="flex flex-col gap-3.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] pl-1.5 italic">Execution Date</label>
                        <input 
                            type="date" required value={form.date} onChange={e => setForm({...form, date: e.target.value})}
                            className="w-full px-6 py-5 bg-white/[0.03] border border-white/[0.05] focus:border-white/[0.15] rounded-[22px] outline-none transition-all text-sm font-black text-white shadow-inner uppercase tracking-[0.2em] text-center focus:ring-4 focus:ring-brand-primary/5 hover:bg-white/[0.05]"
                        />
                    </div>
                    
                    <div className="flex flex-col gap-3.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] pl-1.5 italic">Flux Polarity</label>
                        <div className="flex items-center gap-3 p-1.5 bg-white/[0.03] rounded-2xl border border-white/[0.05] shadow-inner">
                            <button 
                                type="button" onClick={() => setForm({...form, type: 'income'})}
                                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-xl transition-all duration-300 text-[11px] font-black uppercase tracking-[0.25em] italic ${form.type === 'income' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-inner shadow-emerald-500/10 scale-[1.03]' : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.03]'}`}
                            >
                                <ArrowUpCircle size={18} /> Credit
                            </button>
                            <button 
                                type="button" onClick={() => setForm({...form, type: 'expense'})}
                                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-xl transition-all duration-300 text-[11px] font-black uppercase tracking-[0.25em] italic ${form.type === 'expense' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-inner shadow-rose-500/10 scale-[1.03]' : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.03]'}`}
                            >
                                <ArrowDownCircle size={18} /> Debit
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    <div className="flex flex-col gap-3.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] pl-1.5 italic">Allocation Class</label>
                        <div className="relative group/sel">
                          <Box size={14} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none group-focus-within/sel:text-brand-primary transition-colors" />
                          <select 
                              required value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                              className="w-full pl-14 pr-6 py-5 bg-white/[0.03] border border-white/[0.05] focus:border-white/[0.15] rounded-[22px] outline-none transition-all text-sm font-black text-white appearance-none text-center shadow-inner select-none cursor-pointer hover:bg-white/[0.05] italic uppercase tracking-widest"
                          >
                              <option value="" disabled>IDENTIFY DATA-GROUP</option>
                              {categories.map(c => <option key={c} value={c} className="bg-dark-950 border-none text-gray-200">{c.toUpperCase()}</option>)}
                          </select>
                          <ChevronRight size={14} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none group-focus-within/sel:translate-x-1 transition-transform" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-3.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] pl-1.5 italic">Capital Quantum (USD)</label>
                        <input 
                            type="number" required placeholder="0.00" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})}
                            className="w-full px-8 py-5 bg-white/[0.03] border border-white/[0.05] focus:border-white/[0.15] rounded-[22px] outline-none transition-all text-3xl font-black text-white text-center tabular-nums shadow-inner placeholder:text-gray-800 placeholder:italic focus:ring-4 focus:ring-brand-primary/5 hover:bg-white/[0.05]"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-3.5">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] pl-1.5 italic">Operational Context / Insight</label>
                    <textarea 
                        placeholder="Log detailed analytic observation for this capital mutation. Specify risk variables or session identifiers if applicable..." value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                        className="w-full p-8 bg-white/[0.03] border border-white/[0.05] focus:border-white/[0.15] rounded-[28px] outline-none transition-all text-sm font-semibold text-gray-400 h-32 resize-none shadow-inner italic leading-relaxed focus:text-white hover:bg-white/[0.05] custom-scrollbar"
                    />
                </div>
            </div>

            <div className="flex flex-col gap-6 z-10 pt-4">
              <button type="submit" className="w-full py-6 bg-brand-primary text-white hover:bg-brand-primary/90 rounded-[24px] font-black text-xs uppercase tracking-[0.5em] flex items-center justify-center gap-5 transition-all hover:scale-[1.03] active:scale-[0.98] shadow-5xl shadow-brand-primary/40 group/exec relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/exec:opacity-100 transition-opacity" />
                  <ShieldCheck size={22} className="group-hover/exec:rotate-12 transition-transform" />
                  <span className="relative z-10 -translate-y-0.5">{editData ? "Execute Mutation refinement" : "Commit Sequential Flux"}</span>
                  <Activity size={18} className="absolute right-10 opacity-40 group-hover/exec:scale-125 transition-transform" />
              </button>
              
              <div className="flex items-center justify-center gap-4 opacity-30 mt-2">
                <div className="w-12 h-[1px] bg-white opacity-20" />
                <span className="text-[9px] font-extrabold uppercase tracking-[0.6em] text-white italic">Verifying Local Node Integrity</span>
                <div className="w-12 h-[1px] bg-white opacity-20" />
              </div>
            </div>
            
            <div className="absolute right-[-10%] bottom-[-10%] opacity-[0.03] pointer-events-none group-hover:opacity-10 transition-opacity duration-[2s]">
              <Zap size={180} strokeWidth={1} />
            </div>
        </form>
    )

}
