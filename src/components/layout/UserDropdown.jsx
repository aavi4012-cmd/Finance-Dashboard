import { motion, AnimatePresence } from "framer-motion"
import { Shield, Eye, Settings, LogOut, ChevronRight, User, Terminal, Lock, Star } from "lucide-react"

export default function UserDropdown({ role, setRole, setIsOpen }) {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className="absolute right-0 mt-3 w-72 glass border-white/[0.1] p-3 rounded-3xl shadow-5xl overflow-hidden z-[100] backdrop-blur-[100px] border-t border-white/20"
        >
            <div className="px-4 py-4 mb-3 border-b border-white/[0.05] flex items-center justify-between group">
                <div className="flex flex-col gap-1.5 translate-y-1">
                    <span className="text-[11px] font-black uppercase text-white tracking-[0.4em] leading-none italic shadow-glow">Identity Node</span>
                    <p className="text-[9px] font-black uppercase text-gray-600 tracking-[0.3em] italic group-hover:text-gray-400 group-hover:translate-x-1.5 transition-all">Verified session active</p>
                </div>
                <Terminal size={14} className="text-gray-700 opacity-40 group-hover:text-brand-primary group-hover:rotate-12 transition-all" />
            </div>

            <div className="flex flex-col gap-2 relative z-10">
                <button 
                    onClick={() => { setRole('admin'); setIsOpen(false); }}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all border border-transparent hover:scale-[1.03] active:scale-[0.98] ${role === 'admin' ? 'bg-brand-primary/15 text-white border-brand-primary/20 shadow-4xl shadow-brand-primary/10' : 'text-gray-500 hover:bg-white/[0.05] hover:text-gray-300'}`}
                >
                    <div className={`p-2.5 rounded-xl transition-all ${role === 'admin' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/[0.03] text-gray-700 group-hover:text-gray-400'}`}>
                        <Shield size={18} />
                    </div>
                    <div className="flex flex-col items-start leading-none gap-1">
                        <span className="text-sm font-black uppercase tracking-tighter italic leading-none">Administrative Core</span>
                        <span className="text-[9px] uppercase font-black text-gray-600 tracking-widest leading-none mt-1">Full Mutation Access</span>
                    </div>
                </button>

                <button 
                    onClick={() => { setRole('viewer'); setIsOpen(false); }}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all border border-transparent hover:scale-[1.03] active:scale-[0.98] ${role === 'viewer' ? 'bg-brand-primary/15 text-white border-brand-primary/20 shadow-4xl shadow-brand-primary/10' : 'text-gray-500 hover:bg-white/[0.05] hover:text-gray-300'}`}
                >
                    <div className={`p-2.5 rounded-xl transition-all ${role === 'viewer' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/[0.03] text-gray-700 group-hover:text-gray-400'}`}>
                        <Eye size={18} />
                    </div>
                    <div className="flex flex-col items-start leading-none gap-1">
                        <span className="text-sm font-black uppercase tracking-tighter italic leading-none">Secure Observer</span>
                        <span className="text-[9px] uppercase font-black text-gray-600 tracking-widest leading-none mt-1">Registry Read-Only</span>
                    </div>
                </button>
            </div>

            <div className="h-[1px] w-full bg-white/[0.05] my-4" />

            <div className="flex flex-col gap-1.5">
                {[
                    { label: 'Security Protocols', icon: <Lock size={16} /> },
                    { label: 'Dev. Environment', icon: <Settings size={16} /> },
                ].map(item => (
                    <button key={item.label} className="w-full flex items-center justify-between p-3.5 rounded-2xl text-gray-500 hover:text-white hover:bg-white/[0.05] transition-all group/item select-none cursor-default">
                        <div className="flex items-center gap-3.5 italic">
                            <span className="group-hover/item:scale-110 group-hover/item:text-brand-primary transition-transform opacity-40 group-hover/item:opacity-100">{item.icon}</span>
                            <span className="text-[10px] font-black uppercase tracking-[0.25em] translate-y-0.5">{item.label}</span>
                        </div>
                        <ChevronRight size={14} className="opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1.5 transition-all text-gray-700" />
                    </button>
                ))}
            </div>

            <div className="h-[1px] w-full bg-white/[0.05] my-4" />

            <button className="w-full flex items-center justify-center gap-3.5 p-4 rounded-2xl text-rose-500 hover:bg-rose-500/10 transition-all group/out mb-2 hover:scale-[1.03] active:scale-[0.98] cursor-pointer">
                <LogOut size={18} className="group-hover/out:rotate-12 transition-transform" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] translate-y-0.5 italic">Eject Session</span>
            </button>
            
            <div className="absolute right-[-20%] bottom-[-10%] opacity-[0.03] pointer-events-none group-hover:opacity-10 transition-opacity">
              <Star size={120} strokeWidth={1} />
            </div>
        </motion.div>
    )
}
