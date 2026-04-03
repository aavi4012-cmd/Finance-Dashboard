import Sidebar from "./Sidebar"
import Header from "./Header"
import { motion, AnimatePresence } from "framer-motion"
import { useFinance } from "../../hooks/useFinance"

export default function Layout({ children }) {
    const { isSidebarOpen } = useFinance()

    return (
        <div className="flex min-h-screen bg-[#030303] text-gray-200 selection:bg-brand-primary/30 overflow-x-hidden">
            
            {/* AMBIENT BACKGROUND SYSTEM */}
            <div className="fixed inset-0 pointer-events-none z-[-1]">
                <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-brand-primary/5 blur-[120px] rounded-full opacity-50" />
                <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-indigo-500/5 blur-[100px] rounded-full opacity-30" />
            </div>

            {/* SIDEBAR - FIXED WIDTH CONTROL */}
            <Sidebar />
            
            {/* MAIN OPERATIONAL INTERFACE */}
            <div 
                className={`flex-1 flex flex-col min-h-screen transition-all duration-500 ease-in-out ${isSidebarOpen ? 'lg:ml-72' : 'lg:ml-24'}`}
            >
                <Header />
                
                <main className="flex-1 w-full flex flex-col p-6 sm:p-10 lg:p-12">
                    <div className="w-full max-w-screen-2xl mx-auto flex-1 flex flex-col gap-8">
                        <AnimatePresence mode="wait">
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="w-full flex-1"
                            >
                                {children}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>

                <footer className="w-full max-w-screen-2xl mx-auto px-6 py-12 border-t border-white/[0.05] mt-12 flex flex-col sm:flex-row justify-between items-center gap-6 opacity-40">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">FinanceOS &bull; Enterprise Kernel v8.1</span>
                    <div className="flex gap-8">
                        {['Security', 'Protocols', 'Privacy', 'Status'].map(l => (
                          <span key={l} className="text-[10px] font-black uppercase tracking-widest hover:text-white cursor-pointer transition-colors ">{l}</span>
                        ))}
                    </div>
                </footer>
            </div>
        </div>
    )
}
