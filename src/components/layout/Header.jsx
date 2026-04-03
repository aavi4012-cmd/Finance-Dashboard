import { useState } from "react"
import { useFinance } from "../../hooks/useFinance"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Bell, ChevronDown, User, Command, SlidersHorizontal, Activity } from "lucide-react"
import NotificationDropdown from "./NotificationDropdown"
import UserDropdown from "./UserDropdown"

export default function Header() {
    const { 
        role, setRole, searchTerm, setSearchTerm, 
        notifications, clearNotifications,
    } = useFinance()
    
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
    const [isNotifyMenuOpen, setIsNotifyMenuOpen] = useState(false)
    const [isSearchFocused, setIsSearchFocused] = useState(false)

    const unreadCount = notifications.filter(n => n.unread).length

    return (
        <header className="sticky top-0 z-[100] w-full h-20 bg-dark-950/60 border-b border-white/[0.05] px-6 sm:px-10 flex items-center justify-between pointer-events-auto backdrop-blur-xl shadow-none">
            <div className="flex-1 max-w-xl flex items-center gap-4 relative group/search">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-3 text-gray-500 group-focus-within/search:text-brand-primary transition-all">
                  <Search size={18} strokeWidth={2.5} className={isSearchFocused ? 'scale-110 drop-shadow-glow' : ''} />
                </div>
                <input 
                    type="text" 
                    placeholder="Search ledger records..." 
                    value={searchTerm}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-14 py-3 bg-white/[0.03] border border-white/[0.05] focus:border-brand-primary/40 rounded-xl outline-none transition-all font-bold text-xs text-gray-200 placeholder-gray-600 group/input relative z-10"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-2 px-2 py-1 bg-white/[0.03] rounded-lg border border-white/[0.05] opacity-40 group-focus-within/search:opacity-100 transition-all z-20">
                    <Command size={12} className="text-gray-500" />
                    <span className="text-[9px] font-black uppercase text-gray-500 tracking-widest translate-y-0.5">K</span>
                </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-8 ml-6 relative z-[110]">
                {/* NOTIFICATIONS */}
                <div className="relative">
                    <button 
                        onClick={() => { setIsNotifyMenuOpen(!isNotifyMenuOpen); setIsUserMenuOpen(false); }}
                        className="p-3 rounded-xl bg-white/[0.02] text-gray-500 hover:text-white hover:bg-white/[0.05] transition-all relative border border-white/5 active:scale-95 group/notify"
                    >
                        <Bell size={20} strokeWidth={2} className="group-hover/notify:scale-110 transition-transform" />
                        {unreadCount > 0 && (
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-primary rounded-full border border-dark-950 shadow-glow animate-pulse"></span>
                        )}
                    </button>
                    <AnimatePresence>
                        {isNotifyMenuOpen && (
                            <NotificationDropdown 
                                notifications={notifications} 
                                clearNotifications={() => { clearNotifications(); setIsNotifyMenuOpen(false); }} 
                            />
                        )}
                    </AnimatePresence>
                </div>

                <div className="w-[1px] h-6 bg-white/[0.05] hidden sm:block" />

                {/* USER PROFILE */}
                <div className="relative">
                    <button 
                        onClick={() => { setIsUserMenuOpen(!isUserMenuOpen); setIsNotifyMenuOpen(false); }}
                        className="flex items-center gap-4 p-1.5 pr-4 rounded-xl hover:bg-white/[0.05] transition-all border border-white/[0.05] active:scale-95 group/profile relative"
                    >
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-brand-primary to-indigo-600 flex items-center justify-center text-sm font-black shadow-lg shadow-brand-primary/20 transition-transform group-hover/profile:scale-105 relative z-20">
                            <User size={20} strokeWidth={2.5} className="text-white drop-shadow-glow" />
                        </div>
                        <div className="hidden md:flex flex-col items-start leading-none gap-1.5 translate-y-0.5">
                            <span className="text-[11px] font-black tracking-tight text-white uppercase italic">{role === 'admin' ? 'Admin' : 'Viewer'}</span>
                            <span className="text-[8px] text-gray-500 uppercase font-black tracking-[0.2em] italic">Active</span>
                        </div>
                        <ChevronDown size={14} className={`text-gray-500 transition-transform duration-300 ml-1 opacity-40 group-hover/profile:opacity-100 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                        {isUserMenuOpen && (
                            <UserDropdown role={role} setRole={setRole} setIsOpen={setIsUserMenuOpen} />
                        )}
                    </AnimatePresence>
                </div>
            </div>
            
            <div className="absolute left-[300px] top-[10px] opacity-[0.02] pointer-events-none group-focus-within/search:opacity-[0.05] transition-opacity">
              <Activity size={100} strokeWidth={1} />
            </div>
        </header>
    )
}
