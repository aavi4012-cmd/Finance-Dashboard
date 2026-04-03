import { useState, useMemo } from "react"
import { useFinance } from "../../hooks/useFinance"
import { 
  Search, 
  Edit2, 
  Trash2, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  ChevronLeft,
  ChevronRight,
  Download, 
  Table2, 
  SearchSlash, 
  ArrowRightCircle, 
  SlidersHorizontal,
  PlusCircle,
  FileSpreadsheet,
  Layers,
  ArrowDownIcon,
  ArrowUpIcon,
  Filter,
  CheckCircle2,
  MoreVertical,
  Activity,
  History,
  DatabaseZap
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import TransactionForm from "../forms/TransactionForm"

export default function TransactionTable() {
    const { 
        transactions, role, deleteTransaction, 
        searchTerm, setSearchTerm, 
        filterType, setFilterType,
        sortBy, setSortBy,
        sortOrder, setSortOrder
    } = useFinance()
    
    const [editTx, setEditTx] = useState(null)
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 8

    const filtered = useMemo(() => {
        return transactions
            .filter(t => (filterType === 'all' || t.type === filterType) && 
                        (t.category.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         t.description.toLowerCase().includes(searchTerm.toLowerCase())))
            .sort((a, b) => {
                const factor = sortOrder === 'asc' ? 1 : -1
                if (sortBy === 'date') return (new Date(a.date) - new Date(b.date)) * factor
                if (sortBy === 'amount') return (a.amount - b.amount) * factor
                return 0
            })
    }, [transactions, searchTerm, filterType, sortBy, sortOrder])

    const totalPages = Math.ceil(filtered.length / itemsPerPage)
    const paginatedItems = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return filtered.slice(start, start + itemsPerPage)
    }, [filtered, currentPage])

    const handleSort = (key) => {
        if (sortBy === key) setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
        else { setSortBy(key); setSortOrder('desc') }
        setCurrentPage(1)
    }

    const exportToCSV = () => {
        if (filtered.length === 0) return
        const headers = ["Date,Category,Type,Amount,Description\n"]
        const rows = filtered.map(t => `${t.date},${t.category},${t.type},${t.amount},${t.description}\n`)
        const blob = new Blob([...headers, ...rows], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `ledger_export_${new Date().toISOString().split('T')[0]}.csv`
        a.click()
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass premium-card p-8 sm:p-12 shadow-premium border border-white/[0.04] group/table"
        >
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 relative z-20 pb-10 border-b border-white/[0.05]">
                <div className="flex items-start gap-5">
                    <div className="w-14 h-14 bg-brand-primary/10 text-brand-primary rounded-xl border border-brand-primary/20 flex items-center justify-center shadow-premium rotate-3 group-hover/table:rotate-0 transition-transform duration-700">
                        <History size={24} strokeWidth={2.5} className="drop-shadow-glow" />
                    </div>
                    <div className="flex flex-col gap-2 pt-1 transition-all">
                        <h2 className="text-2xl font-black text-white tracking-widest uppercase italic leading-none drop-shadow-5xl">Registry <span className="text-brand-primary">Ledger</span></h2>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-brand-primary rounded-full animate-ping shadow-glow" />
                            <p className="text-[10px] font-black uppercase text-gray-500 tracking-[0.4em] translate-y-0.5 italic">{filtered.length} Indexed Nodes</p>
                        </div>
                    </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-5 w-full lg:w-auto">
                    <div className="flex items-center gap-3 relative group/filter">
                        <Filter size={14} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/filter:text-brand-primary transition-colors" />
                        <select 
                            value={filterType} onChange={e => { setFilterType(e.target.value); setCurrentPage(1) }}
                            className="pl-14 pr-10 py-5 bg-white/[0.02] border border-white/5 rounded-xl outline-none text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 appearance-none text-center cursor-pointer shadow-inner min-w-[180px] hover:text-gray-300 transition-all hover:bg-white/5"
                        >
                            <option value="all">Global Flux</option>
                            <option value="income">Credits Index</option>
                            <option value="expense">Debits Index</option>
                        </select>
                        <ChevronDown size={14} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-700 group-hover/filter:translate-y-[-40%]" />
                    </div>

                    <button onClick={exportToCSV} className="p-5 bg-white/[0.02] text-gray-500 rounded-xl border border-white/5 hover:text-white hover:bg-white/5 transition-all shadow-premium active:scale-95 group/csv relative overflow-hidden">
                        <FileSpreadsheet size={22} className="group-hover/csv:rotate-6 transition-transform" />
                    </button>

                    {role === 'admin' && (
                        <button 
                            onClick={() => { setEditTx(null); setIsFormOpen(true) }}
                            className="bg-brand-primary text-white pl-8 pr-12 py-5 rounded-2xl flex items-center justify-center gap-4 hover:scale-[1.05] active:scale-95 transition-all font-black text-[11px] uppercase tracking-[0.6em] shadow-premium shadow-brand-primary/20 group/btn italic overflow-hidden"
                        >
                            <PlusCircle size={20} strokeWidth={2.5} className="drop-shadow-glow" /> 
                            <span className="translate-y-0.5">Log Flux</span>
                        </button>
                    )}
                </div>
            </div>

            <div className="w-full relative z-10 overflow-hidden flex flex-col gap-10 mt-10">
                {filtered.length > 0 ? (
                    <div className="overflow-x-auto rounded-3xl border border-white/[0.04] bg-dark-950/40 custom-scrollbar shadow-premium">
                        <table className="w-full text-left border-separate border-spacing-y-1 px-4 pb-4">
                            <thead>
                                <tr>
                                    {[
                                        {label: 'Date', key: 'date'},
                                        {label: 'Category', key: 'category'},
                                        {label: 'Type', key: 'type', center: true},
                                        {label: 'Capital Value', key: 'amount', right: true}
                                    ].map(col => (
                                        <th 
                                            key={col.key} 
                                            onClick={() => handleSort(col.key)}
                                            className={`px-8 py-8 text-[9px] font-black text-gray-600 uppercase tracking-[0.6em] cursor-pointer hover:text-brand-primary transition-all select-none italic ${col.center ? 'text-center' : ''} ${col.right ? 'text-right' : ''}`}
                                        >
                                            <div className={`flex items-center gap-3 ${col.center ? 'justify-center' : ''} ${col.right ? 'justify-end' : ''}`}>
                                                {col.label}
                                                {sortBy === col.key && (
                                                <div className="text-brand-primary shadow-glow">
                                                    {sortOrder === 'asc' ? <ArrowUpIcon size={12} strokeWidth={3} /> : <ArrowDownIcon size={12} strokeWidth={3} />}
                                                </div>
                                                )}
                                            </div>
                                        </th>
                                    ))}
                                    {role === 'admin' && <th className="px-8 py-8 text-[9px] font-black text-gray-600 uppercase tracking-[0.6em] text-center w-40 italic">Actions</th>}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.02]">
                                <AnimatePresence mode="popLayout">
                                    {paginatedItems.map((t, idx) => (
                                        <motion.tr 
                                            key={t.id}
                                            layout
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ delay: idx * 0.03 }}
                                            className="hover:bg-white/[0.02] transition-all group/row cursor-default"
                                        >
                                            <td className="px-8 py-6">
                                                <span className="text-[12px] font-bold text-gray-400 tracking-tight tabular-nums group-hover/row:text-white transition-colors rotate-3 group-hover/row:rotate-0 inline-block">{t.date}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col leading-none gap-2">
                                                    <span className="text-sm font-black text-white italic uppercase tracking-widest drop-shadow-5xl truncate max-w-[200px]">{t.category}</span>
                                                    <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest truncate max-w-[280px] italic shadow-inner group-hover/row:text-gray-400 transition-colors">{t.description}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-center">
                                                <div className="flex justify-center">
                                                    <span className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border italic shadow-inner transition-all duration-700 group-hover/row:scale-110 ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                                                        {t.type}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <span className={`text-xl font-black tabular-nums transition-all italic tracking-tight drop-shadow-5xl ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                                                </span>
                                            </td>
                                            {role === 'admin' && (
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center justify-center gap-3 opacity-20 group-hover/row:opacity-100 transition-all translate-x-10 group-hover/row:translate-x-0">
                                                        <button onClick={() => { setEditTx(t); setIsFormOpen(true) }} className="p-3 bg-white/5 text-gray-500 hover:text-brand-primary hover:bg-brand-primary/10 rounded-xl transition-all active:scale-90 border border-white/5 shadow-premium">
                                                        <Edit2 size={16} strokeWidth={2.5} />
                                                        </button>
                                                        <button onClick={() => deleteTransaction(t.id)} className="p-3 bg-white/5 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all active:scale-90 border border-white/5 shadow-premium">
                                                        <Trash2 size={16} strokeWidth={2.5} />
                                                        </button>
                                                    </div>
                                                </td>
                                            )}
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-32 rounded-3xl border border-white/[0.04] bg-dark-950/20 gap-8">
                        <div className="p-8 rounded-full bg-white/[0.02] border border-white/5 text-gray-700 animate-float">
                            <SearchSlash size={60} strokeWidth={1} />
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-2xl font-black italic uppercase text-white tracking-widest drop-shadow-5xl">Zero Fragments Identified</span>
                            <p className="text-[10px] font-black uppercase text-gray-600 tracking-[0.4em] italic shadow-inner">Modify search query or reset analytic filters</p>
                        </div>
                        <button onClick={() => { setSearchTerm(""); setFilterType("all") }} className="px-8 py-4 bg-brand-primary/10 text-brand-primary border border-brand-primary/20 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-brand-primary/20 transition-all">Reset Sequence</button>
                    </motion.div>
                )}

                {totalPages > 1 && (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-10 px-6 py-8 bg-white/[0.01] rounded-2xl border border-white/[0.03] shadow-inner select-none transition-all hover:bg-white/[0.02]">
                        <div className="flex flex-col leading-none gap-2 translate-x-2">
                          <span className="text-[9px] font-black uppercase text-gray-600 tracking-[0.4em] italic mb-1">Pagination Index</span>
                          <span className="text-[12px] font-black text-gray-400 tracking-[0.1em] uppercase italic">Sequence <span className="text-white">{currentPage}</span> of <span className="text-gray-600">{totalPages}</span></span>
                        </div>
                        <div className="flex items-center gap-3">
                            <button 
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                                className="p-4 bg-white/[0.02] text-gray-500 rounded-xl hover:text-white hover:bg-brand-primary/20 disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-premium border border-white/5"
                            >
                                <ChevronLeft size={20} strokeWidth={3} />
                            </button>
                            
                            <div className="flex items-center gap-2">
                                {Array.from({ length: totalPages }).map((_, i) => (
                                    <button 
                                        key={i} 
                                        onClick={() => setCurrentPage(i+1)}
                                        className={`w-10 h-10 rounded-lg text-[9px] font-black uppercase tracking-tight italic transition-all duration-500 ${currentPage === i + 1 ? 'bg-brand-primary text-white shadow-glow translate-y-[-2px]' : 'bg-white/[0.02] text-gray-600 hover:bg-white/[0.05] hover:text-gray-300'}`}
                                    >
                                        {(i + 1).toString().padStart(2, '0')}
                                    </button>
                                ))}
                            </div>

                            <button 
                                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                disabled={currentPage === totalPages}
                                className="p-4 bg-white/[0.02] text-gray-500 rounded-xl hover:text-white hover:bg-brand-primary/20 disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-premium border border-white/5"
                            >
                                <ChevronRight size={20} strokeWidth={3} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {isFormOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#000]/95 backdrop-blur-3xl z-[2000] flex items-center justify-center p-8 overflow-y-auto pointer-events-auto"
                    >
                        <motion.div 
                            initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
                            className="relative w-full max-w-xl"
                        >
                            <button 
                                onClick={() => setIsFormOpen(false)} 
                                className="absolute -top-16 right-0 text-gray-500 hover:text-white transition-all uppercase tracking-[0.4em] text-[10px] bg-white/5 px-6 py-3 rounded-xl border border-white/10 flex items-center gap-3 backdrop-blur-3xl group shadow-premium"
                            >
                                <ArrowRightCircle size={18} className="rotate-180 group-hover:-translate-x-1 transition-transform" /> 
                                <span className="translate-y-0.5 italic">Cancel Ingest</span>
                            </button>
                            <TransactionForm editData={editTx} onSave={() => setIsFormOpen(false)} />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
