import { useFinance } from "../hooks/useFinance"
import { Sparkles, Target, TrendingUp, AlertCircle, TrendingDown, Cpu, Box, Database, Zap, Activity, ShieldAlert, PieChart, BarChart3, LineChart } from "lucide-react"
import { motion } from "framer-motion"
import { useMemo } from "react"

export default function Insights({ transactions: externalTransactions }) {
    const { transactions: contextTransactions } = useFinance()
    const transactions = externalTransactions || contextTransactions
    
    const stats = useMemo(() => {
        const expenses = transactions.filter(t => t.type === 'expense')
        const income = transactions.filter(t => t.type === 'income')
        
        const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0)
        const totalIncome = income.reduce((sum, t) => sum + t.amount, 0)
        
        const categoryTotals = {}
        expenses.forEach(e => {
            categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount
        })
        
        const highestCategory = Object.entries(categoryTotals).sort((a,b) => b[1] - a[1])[0]
        const avgTransaction = transactions.length > 0 ? (transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length).toFixed(0) : 0
        const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0

        return {
            totalIncome,
            totalExpenses,
            highestCategory,
            avgTransaction,
            savingsRate,
            isDeficit: totalExpenses > totalIncome
        }
    }, [transactions])

    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-10 glass p-10 sm:p-14 bg-dark-900/40 relative h-fit shadow-premium border border-white/[0.04] group/insight"
        >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5 pb-10 border-b border-white/[0.05]">
                <div className="flex flex-col gap-5">
                    <h2 className="text-4xl font-black text-white tracking-widest uppercase italic drop-shadow-5xl leading-none">AI <span className="text-brand-primary">Heuristics</span></h2>
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse shadow-glow" />
                        <p className="text-[9px] font-black uppercase text-gray-500 tracking-[0.4em] italic shadow-inner">Streaming Predictive Observations v4.0</p>
                    </div>
                </div>
                <div className="p-3.5 glass border border-white/10 group-hover/insight:rotate-12 transition-transform duration-700 shadow-premium text-brand-primary">
                  <Cpu size={24} strokeWidth={2.5} className="animate-pulse" />
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                {/* HIGHEST SPENDING */}
                <div className="p-8 bg-rose-500/[0.03] border border-rose-500/10 rounded-2xl flex items-center gap-6 relative group/node hover:border-rose-500/30 transition-all duration-500 shadow-premium overflow-hidden">
                    <div className="w-16 h-16 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 shadow-premium transition-all group-hover/node:rotate-12">
                        <PieChart size={24} strokeWidth={2.5} />
                    </div>
                    <div className="flex flex-col gap-1 translate-y-1">
                        <span className="text-[8px] font-black uppercase text-rose-500/60 tracking-[0.3em] italic leading-none group-hover/node:translate-x-1.5 transition-transform mb-1">Peak Drain</span>
                        <p className="text-xl font-black text-white tracking-tight leading-none italic uppercase drop-shadow-5xl truncate max-w-[120px]">
                          {stats.highestCategory ? stats.highestCategory[0] : "Nil"}
                        </p>
                    </div>
                </div>

                {/* AVERAGE TRANSACTION */}
                <div className="p-8 bg-brand-primary/[0.03] border border-brand-primary/10 rounded-2xl flex items-center gap-6 relative group/node hover:border-brand-primary/30 transition-all duration-500 shadow-premium overflow-hidden">
                    <div className="w-16 h-16 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary shadow-premium transition-all group-hover/node:rotate-12">
                        <BarChart3 size={24} strokeWidth={2.5} />
                    </div>
                    <div className="flex flex-col gap-1 translate-y-1">
                        <span className="text-[8px] font-black uppercase text-brand-primary/60 tracking-[0.3em] italic leading-none group-hover/node:translate-x-1.5 transition-transform mb-1">Mean Quantum</span>
                        <p className="text-xl font-black text-white tracking-tight leading-none italic uppercase drop-shadow-5xl">
                          ${stats.avgTransaction.toLocaleString()}
                        </p>
                    </div>
                </div>
                
                {/* SAVINGS RATE */}
                <div className="p-8 bg-indigo-500/[0.03] border border-indigo-500/10 rounded-2xl flex items-center gap-6 relative group/node hover:border-indigo-500/30 transition-all duration-500 shadow-premium overflow-hidden">
                    <div className="w-16 h-16 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-premium transition-all group-hover/node:rotate-12">
                        <LineChart size={24} strokeWidth={2.5} />
                    </div>
                    <div className="flex flex-col gap-1 translate-y-1">
                        <span className="text-[8px] font-black uppercase text-indigo-400/60 tracking-[0.3em] italic leading-none group-hover/node:translate-x-1.5 transition-transform mb-1">Retention Yield</span>
                        <p className="text-xl font-black text-white tracking-tight leading-none italic uppercase drop-shadow-5xl">
                          {stats.savingsRate}%
                        </p>
                    </div>
                </div>

                {/* SYSTEM OBSERVATION LOG */}
                <div className={`p-8 rounded-2xl border flex flex-col gap-5 relative group/obsv transition-all duration-500 select-none shadow-premium overflow-hidden ${stats.isDeficit ? 'bg-rose-500/[0.03] border-rose-500/10 hover:border-rose-500/40' : 'bg-brand-primary/[0.03] border-brand-primary/10 hover:border-brand-primary/40'}`}>
                    <div className="flex items-center gap-3 relative z-10 transition-all">
                        <div className={`p-2 rounded-lg transition-transform duration-700 group-hover/obsv:rotate-[360deg] ${stats.isDeficit ? 'bg-rose-500/10 text-rose-500 shadow-glow' : 'bg-brand-primary/10 text-brand-primary shadow-glow'}`}>
                            {stats.isDeficit ? <ShieldAlert size={20} /> : <Zap size={20} />}
                        </div>
                        <span className={`text-[9px] font-black uppercase tracking-[0.4em] drop-shadow-5xl italic leading-none group-hover/obsv:translate-x-2 transition-transform ${stats.isDeficit ? 'text-rose-400' : 'text-brand-primary'}`}>System Observation Log</span>
                    </div>
                    <p className={`text-[11px] font-black tracking-tight leading-relaxed italic z-10 opacity-30 group-hover/obsv:opacity-100 transition-opacity ${stats.isDeficit ? 'text-rose-200' : 'text-indigo-200'} shadow-inner`}>
                        {stats.isDeficit ? "CRITICAL DEFICIT: SKew towards burn detected." : "OPTIMAL: Yield tracking 4.5% above mean."}
                    </p>
                </div>
            </div>
            
            <div className="absolute right-[-10%] top-[-10%] w-96 h-96 bg-brand-primary/5 blur-[120px] rounded-full pointer-events-none group-hover:scale-150 transition-transform duration-[3s]" />
        </motion.div>
    )
}