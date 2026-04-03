import { motion, AnimatePresence } from "framer-motion"
import { Bell, ShieldAlert, CheckCircle2, ChevronRight, Inbox } from "lucide-react"

export default function NotificationDropdown({ notifications, clearNotifications }) {
    const unreadCount = notifications.filter(n => n.unread).length

    return (
        <motion.div 
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="absolute right-0 mt-3 w-[400px] glass border-white/[0.1] rounded-[32px] overflow-hidden shadow-5xl z-[100] backdrop-blur-[80px]"
        >
            <div className="p-6 border-b border-white/[0.05] flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-brand-primary/10 text-brand-primary rounded-lg">
                        <Bell size={18} />
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-sm font-black uppercase text-white tracking-widest leading-none">Intelligence Feed</span>
                        <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] mt-1.5">{unreadCount} Pending Flux Logs</span>
                    </div>
                </div>
                {unreadCount > 0 && (
                    <button 
                        onClick={clearNotifications}
                        className="text-[10px] font-black text-brand-primary uppercase tracking-widest hover:text-white transition-colors"
                    >
                        Index All
                    </button>
                )}
            </div>

            <div className="max-h-[380px] overflow-y-auto custom-scrollbar">
                {notifications.length > 0 ? (
                    <div className="flex flex-col divide-y divide-white/[0.03]">
                        {notifications.map((n) => (
                            <div key={n.id} className={`p-6 flex items-start gap-5 hover:bg-white/[0.03] transition-all cursor-pointer group`}>
                                <div className={`p-3 rounded-2xl ${n.type === 'warning' ? 'bg-rose-500/10 text-rose-500' : 'bg-emerald-500/10 text-emerald-500'} group-hover:rotate-12 transition-transform shadow-xl`}>
                                    {n.type === 'warning' ? <ShieldAlert size={20} /> : <CheckCircle2 size={20} />}
                                </div>
                                <div className="flex-1 flex flex-col gap-1.5 pr-4 relative">
                                    <div className="flex items-center justify-between">
                                        <span className={`text-[12px] font-black uppercase tracking-tight italic ${n.unread ? 'text-white' : 'text-gray-400'}`}>{n.title}</span>
                                        <span className="text-[9px] font-black uppercase text-gray-600 tracking-widest leading-none translate-y-0.5">{n.time}</span>
                                    </div>
                                    <p className="text-[11px] font-bold text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors uppercase italic">{n.message}</p>
                                    {n.unread && <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand-primary shadow-[0_0_8px_rgba(79,70,229,0.8)] animate-pulse" />}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-16 flex flex-col items-center justify-center text-center gap-6 opacity-30 select-none">
                        <Inbox size={48} strokeWidth={1} className="text-gray-600" />
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-600 italic">Feed Node Operational : Nil Ingest</span>
                    </div>
                )}
            </div>

            <button className="w-full p-5 bg-white/[0.03] hover:bg-white/[0.05] transition-all border-t border-white/[0.05] flex items-center justify-center gap-2 group">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 group-hover:text-white transition-colors translate-y-0.5">Explore Telemetry Vault</span>
                <ChevronRight size={14} className="text-gray-700 group-hover:translate-x-1 transition-transform" />
            </button>
        </motion.div>
    )
}
