import { useState } from "react"
import { useFinance } from "../../hooks/useFinance"
import { motion, AnimatePresence } from "framer-motion"
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  LineChart, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  Target,
  Zap, 
  Activity,
  Layers,
  Box,
  X,
  CreditCard,
  Radio
} from "lucide-react"

export default function Sidebar() {
    const { isSidebarOpen, setIsSidebarOpen: setIsCollapsed, currentView, setCurrentView } = useFinance()
    const [isMobileOpen, setIsMobileOpen] = useState(false)

    const menuItems = [
        { name: "Dashboard", id: 'dash', icon: <LayoutDashboard size={20} strokeWidth={2.5} /> },
        { name: "Registry", id: 'ledger', icon: <ArrowLeftRight size={20} strokeWidth={2.5} /> },
        { name: "Insights", id: 'insights', icon: <LineChart size={20} strokeWidth={2.5} /> },
        { name: "Equity", id: 'equity', icon: <CreditCard size={20} strokeWidth={2.5} /> },
        { name: "Stream", id: 'stream', icon: <Radio size={20} strokeWidth={2.5} /> },
        { name: "Settings", id: 'config', icon: <Settings size={20} strokeWidth={2.5} />, bottom: true }
    ]

    const handleNav = (item) => {
      setCurrentView(item.name)
      setIsMobileOpen(false)
    }

    return (
        <>
            {/* MOBILE TRIGGER */}
            <div className="lg:hidden fixed bottom-6 right-6 z-[1000] p-5 bg-brand-primary text-white rounded-2xl shadow-premium active:scale-95 transition-all cursor-pointer" onClick={() => setIsMobileOpen(true)}>
              <Layers size={24} />
            </div>

            {/* MOBILE DRAWER */}
            <AnimatePresence>
              {isMobileOpen && (
                <motion.div 
                  initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
                  className="fixed inset-0 bg-dark-950 z-[2000] lg:hidden p-8 flex flex-col gap-12"
                >
                  <button onClick={() => setIsMobileOpen(false)} className="absolute top-8 right-8 p-4 bg-white/5 rounded-xl border border-white/10 text-white">
                    <X size={24} />
                  </button>
                  
                  <div className="flex items-center gap-5 mt-10">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-glow">
                      <Target size={24} />
                    </div>
                    <span className="text-2xl font-black italic uppercase text-white tracking-widest drop-shadow-glow">FinanceOS</span>
                  </div>
                  
                  <nav className="flex flex-col gap-3">
                    {menuItems.map(item => (
                      <button key={item.id} onClick={() => handleNav(item)} className={`flex items-center gap-6 p-6 rounded-2xl transition-all border border-transparent text-left group ${currentView === item.name ? 'bg-brand-primary/10 border-brand-primary/20 text-white' : 'text-gray-500 hover:bg-white/5'}`}>
                        <div className={currentView === item.name ? 'text-brand-primary' : 'text-gray-600'}>
                          {item.icon}
                        </div>
                        <span className="text-xl font-black uppercase tracking-tight italic">{item.name}</span>
                      </button>
                    ))}
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>

            {/* DESKTOP SIDEBAR */}
            <motion.aside 
                layout
                className={`hidden lg:flex flex-col fixed left-0 top-0 bottom-0 bg-[#070708] border-r border-white/[0.05] z-[100] transition-all duration-500 shrink-0 ${isSidebarOpen ? 'w-72' : 'w-24'}`}
            >
                <div className="p-8 mb-4 lg:mb-10 flex items-center gap-5 overflow-hidden whitespace-nowrap">
                    <div className="w-12 h-12 min-w-[3rem] rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-glow rotate-12 transition-transform hover:rotate-0">
                        <Target size={24} strokeWidth={3} />
                    </div>
                    {isSidebarOpen && (
                        <div className="flex flex-col leading-none">
                            <span className="text-2xl font-black text-white tracking-tighter uppercase italic drop-shadow-5xl">Finance<span className="text-brand-primary">OS</span></span>
                            <span className="text-[9px] font-black uppercase text-gray-700 tracking-[0.4em] mt-2.5 italic">Enterprise Registry</span>
                        </div>
                    )}
                </div>

                <div className="flex-1 px-4 flex flex-col gap-2">
                    {menuItems.filter(i => !i.bottom).map((item) => (
                        <button 
                            key={item.id}
                            onClick={() => handleNav(item)}
                            className={`flex items-center gap-6 p-4 rounded-xl transition-all relative group overflow-hidden whitespace-nowrap active:scale-95 ${currentView === item.name ? 'bg-brand-primary/10 text-white border border-brand-primary/20 shadow-premium' : 'text-gray-500 hover:text-white hover:bg-white/[0.03] border border-transparent'}`}
                        >
                            <div className={`transition-all duration-300 ${currentView === item.name ? 'text-brand-primary scale-110 drop-shadow-glow' : 'text-gray-600 group-hover:text-gray-400'}`}>
                                {item.icon}
                            </div>
                            {isSidebarOpen && (
                                <span className={`font-black text-[11px] tracking-widest uppercase italic -translate-y-0.5 ${currentView === item.name ? 'text-white' : 'text-gray-500'}`}>
                                    {item.name}
                                </span>
                            )}
                            {currentView === item.name && (
                                <motion.div layoutId="side-pind" className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand-primary rounded-r-full shadow-glow" />
                            )}
                        </button>
                    ))}
                </div>

                <div className="p-4 flex flex-col gap-2 relative z-10 border-t border-white/[0.03]">
                    {menuItems.filter(i => i.bottom).map((item) => (
                        <button 
                            key={item.id}
                            onClick={() => handleNav(item)}
                            className={`flex items-center gap-6 p-4 rounded-xl transition-all group overflow-hidden whitespace-nowrap active:scale-95 ${currentView === item.name ? 'bg-brand-primary/10 text-white' : 'text-gray-500 hover:text-white hover:bg-white/[0.03]'}`}
                        >
                            <div className={`transition-all duration-300 ${currentView === item.name ? 'text-brand-primary scale-110' : 'text-gray-600 group-hover:text-gray-400'}`}>
                              {item.icon}
                            </div>
                            {isSidebarOpen && <span className="font-black text-[11px] uppercase tracking-widest italic -translate-y-0.5">{item.name}</span>}
                        </button>
                    ))}
                    
                    <button 
                        onClick={() => setIsCollapsed(!isSidebarOpen)}
                        className="mt-4 p-4 bg-white/[0.02] border border-white/[0.05] rounded-xl flex items-center justify-center hover:bg-white/[0.04] transition-all text-gray-700 hover:text-brand-primary group"
                    >
                        {isSidebarOpen ? <ChevronLeft size={20} strokeWidth={3} /> : <ChevronRight size={20} strokeWidth={3} />}
                        {isSidebarOpen && <span className="ml-4 text-[10px] font-black uppercase tracking-[0.4em] italic group-hover:text-gray-300 transition-colors">Lock Feed</span>}
                    </button>
                </div>
            </motion.aside>
        </>
    )
}
