import { useMemo } from "react"
import { useFinance } from "../hooks/useFinance"
import SummaryCard from "../components/cards/SummaryCard"
import TransactionTable from "../components/table/TransactionTable"
import Insights from "../components/Insights"
import BalanceChart from "../components/charts/BalanceChart"
import CategoryChart from "../components/charts/CategoryChart"
import { motion } from "framer-motion"
import { Calendar, Activity, Cpu } from "lucide-react"

export default function Dashboard() {
    const { transactions, timeRange, setTimeRange } = useFinance()

    // FILTER TRANSACTIONS BASED ON TIME RANGE
    const filteredTransactions = useMemo(() => {
        const now = new Date("2024-04-01") // Mock current date
        return transactions.filter(t => {
            const tDate = new Date(t.date)
            const diffDays = (now - tDate) / (1000 * 60 * 60 * 24)
            
            if (timeRange === '24H') return diffDays <= 1
            if (timeRange === '7D') return diffDays <= 7
            if (timeRange === '1M') return diffDays <= 30
            if (timeRange === '1Y') return diffDays <= 365
            return true
        })
    }, [transactions, timeRange])

    const totals = useMemo(() => {
        const income = filteredTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
        const expense = filteredTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
        return { income, expense, balance: income - expense }
    }, [filteredTransactions])

    const timeOptions = [
      { label: '24H', value: '24H' },
      { label: '7D', value: '7D' },
      { label: '1M', value: '1M' },
      { label: '1Y', value: '1Y' }
    ]

    return (
        <div className="flex flex-col gap-10 w-full max-w-screen-2xl mx-auto pb-24">
            
            {/* OPERATIONAL HEADER */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 pb-10 border-b border-white/[0.05] relative group/cmd">
                <div className="flex flex-col gap-6 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-brand-primary/10 text-brand-primary border border-brand-primary/20 rounded-lg shadow-glow">
                        <Activity size={16} strokeWidth={3} />
                      </div>
                      <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.6em] translate-y-0.5 italic">Session Reference v8.01</span>
                    </div>
                    <h1 className="text-5xl sm:text-7xl font-black text-white tracking-tighter uppercase italic leading-none drop-shadow-5xl">
                        Registry <span className="text-brand-primary">Flux</span>
                    </h1>
                </div>

                <div className="flex items-center gap-6 px-8 py-4 glass rounded-2xl border border-white/5 hover:border-brand-primary/20 hover:bg-white/5 transition-all group/cal cursor-default">
                    <Calendar size={20} className="text-brand-primary group-hover/cal:rotate-12 transition-transform" />
                    <div className="flex flex-col leading-none items-start gap-1.5 translate-y-0.5">
                      <span className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-600 mb-0.5 leading-none italic">Session Date Index</span>
                      <span className="text-lg font-black text-white tracking-widest uppercase italic tabular-nums leading-none">
                        {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                </div>
            </div>

            {/* ROW 1: SUMMARY CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                <SummaryCard title="Total Balance" value={totals.balance} type="balance" trend={14.2} />
                <SummaryCard title="Total Income" value={totals.income} type="income" trend={8.9} />
                <SummaryCard title="Total Expenses" value={totals.expense} type="expense" trend={-4.5} />
            </div>

            {/* ROW 2: CHARTS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-8 flex flex-col gap-8 h-full">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass p-8 sm:p-10 h-[600px] shadow-premium border border-white/[0.04] group/visual relative overflow-hidden flex flex-col gap-10"
                    >
                        <div className="flex justify-between items-center z-10">
                          <div className="flex flex-col gap-2">
                            <h2 className="text-2xl font-black text-white tracking-widest uppercase italic leading-none">Equity Stream</h2>
                            <p className="text-[9px] font-black uppercase text-gray-500 tracking-[0.4em] italic shadow-inner">Operational Flux : {timeRange} Ingest</p>
                          </div>
                          <div className="flex items-center gap-2 p-1.5 bg-white/[0.02] border border-white/5 rounded-xl transition-all">
                            {timeOptions.map(opt => (
                              <button 
                                key={opt.value} 
                                onClick={() => setTimeRange(opt.value)}
                                className={`px-5 py-2.5 rounded-lg text-[9px] font-black tracking-widest uppercase transition-all duration-300 relative ${timeRange === opt.value ? 'text-white' : 'text-gray-600 hover:text-gray-400'}`}
                              >
                                <span className="relative z-10">{opt.label}</span>
                                {timeRange === opt.value && (
                                  <motion.div layoutId="t-pill" className="absolute inset-0 bg-brand-primary rounded-lg shadow-glow shadow-brand-primary/40" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex-1 w-full relative z-10 transition-transform duration-[2s] group-hover/visual:scale-[1.01]">
                          <BalanceChart transactions={filteredTransactions} />
                        </div>
                    </motion.div>
                </div>

                <div className="lg:col-span-4 flex flex-col h-full">
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-8 h-full min-h-[600px] shadow-premium border border-white/[0.04] group/skew relative overflow-hidden flex flex-col gap-10"
                    >
                        <div className="flex flex-col gap-2 border-b border-white/[0.05] pb-8">
                          <h2 className="text-2xl font-black text-white tracking-widest uppercase leading-none italic">Asset Skew</h2>
                          <p className="text-[9px] font-black uppercase text-gray-600 tracking-[0.4em] italic shadow-inner">Cumulative Distribution</p>
                        </div>
                        <div className="flex-1 w-full relative group-hover/skew:scale-[1.05] transition-transform duration-[2s]">
                          <CategoryChart transactions={filteredTransactions} />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* ROW 3: TRANSACTIONS TABLE */}
            <div className="w-full">
                <TransactionTable />
            </div>

            {/* ROW 4: INSIGHTS CARDS */}
            <div className="w-full">
                <Insights transactions={filteredTransactions} />
            </div>

            <div className="fixed bottom-0 right-0 p-10 opacity-[0.02] pointer-events-none group-hover:opacity-10 transition-all duration-[4s]">
              <Cpu size={500} strokeWidth={1} className="rotate-45" />
            </div>
        </div>
    )
}