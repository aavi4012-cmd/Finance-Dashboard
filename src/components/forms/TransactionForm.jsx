import { useState, useEffect } from "react"
import { useFinance } from "../../hooks/useFinance"
import { motion, AnimatePresence } from "framer-motion"
import { X, Check, ArrowDownCircle, ArrowUpCircle, Database, Zap, ShieldCheck, Box, Activity, ChevronRight, AlertCircle } from "lucide-react"

export default function TransactionForm({ editData, onSave }) {
    
    const { addTransaction, updateTransaction } = useFinance()
    const [form, setForm] = useState({
        date: new Date().toISOString().split('T')[0],
        category: "",
        type: "expense",
        amount: "",
        description: ""
    })
    const [errors, setErrors] = useState({})

    useEffect(() => {
        if (editData) setForm(editData)
    }, [editData])

    const validate = () => {
        const newErrors = {}
        if (!form.category) newErrors.category = "Identity node required"
        if (!form.amount || form.amount <= 0) newErrors.amount = "Quantum must be > 0"
        if (!form.description) newErrors.description = "Insight log required"
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!validate()) return
        const tx = { ...form, amount: parseFloat(form.amount) }
        if (editData) updateTransaction(tx)
        else addTransaction(tx)
        onSave()
    }

    const categories = ["Salary", "Food", "Transport", "Shopping", "Rent", "Entertainment", "Utilities", "Freelance", "Investment", "Health", "Gift"]

    return (
        <form onSubmit={handleSubmit} className="glass premium-card p-12 sm:p-20 bg-dark-950/80 rounded-[54px] shadow-5xl w-full border-2 border-white/[0.08] flex flex-col gap-14 relative overflow-hidden backdrop-blur-[120px] border-t border-white/20 select-none">
            {/* AMBIENT LIGHTING ENHANCEMENT */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/10 blur-[200px] rounded-full translate-x-1/2 -translate-y-1/2 opacity-50 animate-pulse-slow" />
            
            <div className="flex flex-col sm:flex-row justify-between items-start z-10 border-b border-white/[0.05] pb-14 gap-12">
                <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 bg-brand-primary rounded-full shadow-glow animate-pulse" />
                      <span className="text-[12px] font-black uppercase text-gray-500 tracking-[0.5em] italic shadow-inner">Command Node: Ledger Mutation v2</span>
                    </div>
                    <h2 className="text-5xl font-black text-white tracking-tighter sm:text-7xl uppercase italic leading-[0.8] drop-shadow-5xl">
                        {editData ? "Refine" : "Log Flux"} <span className="text-brand-primary italic opacity-70">Session</span>
                    </h2>
                </div>
                <div className="p-8 rounded-[32px] bg-brand-primary/10 border border-brand-primary/20 text-brand-primary shadow-5xl rotate-6 scale-110 active:rotate-0 transition-transform hidden lg:flex items-center justify-center relative overflow-hidden group">
                  <Database size={48} strokeWidth={2.5} className="group-hover:rotate-12 transition-transform" />
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
            </div>
            
            <div className="flex flex-col gap-12 z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                    <div className="flex flex-col gap-4">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em] pl-2 italic">Ingest Timestamp</label>
                        <input 
                            type="date" required value={form.date} onChange={e => setForm({...form, date: e.target.value})}
                            className="w-full px-8 py-6 bg-white/[0.03] border-2 border-white/[0.05] focus:border-white/[0.15] rounded-[28px] outline-none transition-all text-[11px] font-black text-white shadow-inner uppercase tracking-[0.4em] text-center focus:ring-[12px] focus:ring-brand-primary/5 hover:bg-white/[0.06]"
                        />
                    </div>
                    
                    <div className="flex flex-col gap-4">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em] pl-2 italic">Flux Polarity Select</label>
                        <div className="flex items-center gap-4 p-2 bg-white/[0.03] rounded-[28px] border-2 border-white/[0.05] shadow-inner">
                            <button 
                                type="button" onClick={() => setForm({...form, type: 'income'})}
                                className={`flex-1 flex items-center justify-center gap-4 py-5 rounded-[22px] transition-all duration-700 text-[11px] font-black uppercase tracking-[0.3em] italic ${form.type === 'income' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-glow scale-[1.05]' : 'text-gray-600 hover:text-gray-400 hover:bg-white/[0.03]'}`}
                            >
                                <ArrowUpCircle size={20} strokeWidth={2.5} /> Credit Flux
                            </button>
                            <button 
                                type="button" onClick={() => setForm({...form, type: 'expense'})}
                                className={`flex-1 flex items-center justify-center gap-4 py-5 rounded-[22px] transition-all duration-700 text-[11px] font-black uppercase tracking-[0.3em] italic ${form.type === 'expense' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30 shadow-glow scale-[1.05]' : 'text-gray-600 hover:text-gray-400 hover:bg-white/[0.03]'}`}
                            >
                                <ArrowDownCircle size={20} strokeWidth={2.5} /> Debit Flux
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                    <div className="flex flex-col gap-4">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em] pl-2 italic">Identity Group</label>
                        <div className="relative group/sel">
                          <Box size={16} className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none group-focus-within/sel:text-brand-primary transition-colors" />
                          <select 
                              required value={form.category} onChange={e => {setForm({...form, category: e.target.value}); setErrors({...errors, category: null})}}
                              className={`w-full pl-18 pr-10 py-6 bg-white/[0.03] border-2 rounded-[28px] outline-none transition-all text-sm font-black text-white appearance-none text-center shadow-inner select-none cursor-pointer hover:bg-white/[0.06] italic uppercase tracking-[0.15em] ${errors.category ? 'border-rose-500/40 text-rose-400' : 'border-white/[0.05] focus:border-white/[0.15]'}`}
                          >
                              <option value="" disabled>IDENTIFY SEQUENCE GROUP</option>
                              {categories.map(c => <option key={c} value={c} className="bg-dark-950 border-none text-gray-200">{c.toUpperCase()}</option>)}
                          </select>
                          <ChevronRight size={16} className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none group-focus-within/sel:translate-x-1 transition-transform" />
                        </div>
                        {errors.category && <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest ml-4 mt-1 italic animate-bounce flex items-center gap-2"><AlertCircle size={10} /> {errors.category}</p>}
                    </div>
                    <div className="flex flex-col gap-4">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em] pl-2 italic">Capital Value (USD)</label>
                        <input 
                            type="number" required placeholder="0.00" value={form.amount} onChange={e => {setForm({...form, amount: e.target.value}); setErrors({...errors, amount: null})}}
                            className={`w-full px-10 py-6 bg-white/[0.03] border-2 rounded-[28px] outline-none transition-all text-4xl font-black text-white text-center tabular-nums shadow-inner placeholder:text-gray-800 placeholder:italic focus:ring-[15px] focus:ring-brand-primary/5 hover:bg-white/[0.06] ${errors.amount ? 'border-rose-500/40 text-rose-400' : 'border-white/[0.05] focus:border-white/[0.15]'}`}
                        />
                        {errors.amount && <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest ml-4 mt-1 italic animate-bounce flex items-center gap-2"><AlertCircle size={10} /> {errors.amount}</p>}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em] pl-2 italic">Contextual Observation Log</label>
                    <textarea 
                        placeholder="Commit detailed analytic context for this sequence. Specify risk variables, session identifiers, or operational nodes if applicable..." 
                        value={form.description} 
                        onChange={e => {setForm({...form, description: e.target.value}); setErrors({...errors, description: null})}}
                        className={`w-full p-10 bg-white/[0.03] border-2 rounded-[36px] outline-none transition-all text-sm font-semibold text-gray-400 h-40 resize-none shadow-inner italic leading-[1.8] focus:text-white hover:bg-white/[0.06] custom-scrollbar ${errors.description ? 'border-rose-500/40' : 'border-white/[0.05] focus:border-white/[0.15]'}`}
                    />
                    {errors.description && <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest ml-4 mt-1 italic animate-bounce flex items-center gap-2"><AlertCircle size={10} /> {errors.description}</p>}
                </div>
            </div>

            <div className="flex flex-col gap-10 z-10 pt-4">
              <button type="submit" className="w-full py-8 bg-brand-primary text-white hover:bg-brand-primary/90 rounded-[32px] font-black text-xs uppercase tracking-[0.6em] flex items-center justify-center gap-6 transition-all hover:scale-[1.03] active:scale-[0.98] shadow-5xl shadow-brand-primary/40 group/exec relative overflow-hidden italic">
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/exec:opacity-100 transition-opacity" />
                  <ShieldCheck size={28} strokeWidth={3} className="group-hover/exec:rotate-12 transition-transform drop-shadow-glow" />
                  <span className="relative z-10 -translate-y-0.5">{editData ? "Execute Mutation refinement" : "Commit Sequential Flux"}</span>
                  <Activity size={24} className="absolute right-12 opacity-30 group-hover/exec:scale-150 transition-all duration-[2s] rotate-12 group-hover/exec:rotate-0" />
              </button>
              
              <div className="flex items-center justify-center gap-6 opacity-30 mt-4 group">
                <div className="w-20 h-[1.5px] bg-brand-primary shadow-glow group-hover:w-32 transition-all duration-1000" />
                <span className="text-[10px] font-black uppercase tracking-[0.8em] text-white italic drop-shadow-5xl">Verifying Session Hash Integrity</span>
                <div className="w-20 h-[1.5px] bg-brand-primary shadow-glow group-hover:w-32 transition-all duration-1000" />
              </div>
            </div>
            
            <div className="absolute left-[-15%] bottom-[-15%] opacity-[0.02] pointer-events-none group-hover:opacity-10 transition-opacity duration-[3s] rotate-[-20deg] scale-[2]">
              <Zap size={240} strokeWidth={1} />
            </div>
        </form>
    )
}
