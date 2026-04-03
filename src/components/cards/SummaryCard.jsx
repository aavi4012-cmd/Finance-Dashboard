import { motion, animate } from "framer-motion"
import { useEffect, useRef } from "react"
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight, Activity, ShieldCheck, Box, Zap, Sparkles } from "lucide-react"

const AnimatedNumber = ({ value }) => {
    const ref = useRef(null)
    useEffect(() => {
        const controls = animate(0, value, {
            duration: 1.5,
            ease: "circOut",
            onUpdate: (latest) => {
                if (ref.current) {
                    ref.current.textContent = `$${Math.floor(latest).toLocaleString()}`
                }
            }
        })
        return () => controls.stop()
    }, [value])
    return <span ref={ref}>$0</span>
}

export default function SummaryCard({ title, value, type, trend }) {
    
    const styleConfig = {
        balance: { 
            icon: <Wallet size={20} strokeWidth={2.5} className="text-white drop-shadow-glow" />, 
            gradient: "from-brand-primary/20",
            label: "GLOBAL HOLDINGS"
        },
        income: { 
            icon: <TrendingUp size={20} strokeWidth={2.5} className="text-white drop-shadow-glow" />, 
            gradient: "from-emerald-500/20",
            label: "ACCUMULATED CREDIT"
        },
        expense: { 
            icon: <TrendingDown size={20} strokeWidth={2.5} className="text-white drop-shadow-glow" />, 
            gradient: "from-rose-500/20",
            label: "OPERATIONAL BURN"
        }
    }

    const currentStyle = styleConfig[type] || styleConfig.balance

    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, scale: 1.01 }}
            className={`glass p-8 flex flex-col justify-between h-[280px] shadow-premium border border-white/[0.04] relative overflow-hidden group/card`}
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${currentStyle.gradient} to-transparent opacity-10 group-hover/card:opacity-30 transition-opacity duration-1000`} />
            
            <div className="flex justify-between items-start z-10">
                <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse shadow-glow" />
                        <span className="text-[9px] font-black uppercase text-gray-500 tracking-[0.4em] leading-none italic">{currentStyle.label}</span>
                    </div>
                    <div className="text-4xl font-black tracking-tighter text-white tabular-nums drop-shadow-5xl flex items-center leading-none italic">
                        <AnimatedNumber value={value} />
                    </div>
                </div>
                
                <div className={`p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center transition-all duration-700 active:scale-95 group-hover/card:rotate-12 group-hover/card:bg-brand-primary/20 hover:border-brand-primary/40`}>
                    {currentStyle.icon}
                </div>
            </div>

            <div className="flex items-center justify-between z-10 border-t border-white/[0.05] pt-8">
                <div className={`flex items-center gap-3 px-4 py-2 rounded-xl text-[10px] font-black uppercase italic tracking-tighter shadow-premium transition-all duration-700 ${trend > 0 ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'}`}>
                    {trend > 0 ? <ArrowUpRight size={14} strokeWidth={3} /> : <ArrowDownRight size={14} strokeWidth={3} />}
                    <span className="translate-y-0.5">{Math.abs(trend)}% Delta</span>
                </div>
                <div className="flex items-center gap-4 text-gray-500 group-hover/card:text-gray-300 transition-colors">
                  <Activity size={14} className="animate-pulse" />
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] italic">Ready</span>
                </div>
            </div>
            
            <div className={`absolute bottom-[-10%] right-[-10%] w-32 h-32 opacity-[0.02] group-hover/card:opacity-[0.06] transition-opacity`}>
              <Sparkles size={80} strokeWidth={1} />
            </div>
        </motion.div>
    )
}