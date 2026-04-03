import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion, useInView } from "framer-motion"
import { useRef, useMemo } from "react"
import { Activity } from 'lucide-react'

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        const val = payload[0].value
        return (
            <div className="glass p-8 rounded-[36px] border-2 border-white/[0.15] shadow-5xl backdrop-blur-[100px] bg-dark-950/80 flex flex-col gap-5 min-w-[240px] border-t border-white/30 select-none">
                <div className="flex items-center justify-between gap-6 border-b border-white/[0.05] pb-4">
                  <div className="flex flex-col leading-none gap-2">
                    <span className="text-[10px] font-black uppercase text-gray-600 tracking-[0.4em] italic shadow-inner">Sequence Reference</span>
                    <p className="text-[13px] font-black uppercase text-white tracking-[0.3em] font-sans italic drop-shadow-5xl">{label}</p>
                  </div>
                  <div className="w-3 h-3 rounded-full bg-brand-primary animate-pulse shadow-glow shadow-brand-primary/80" />
                </div>
                <div className="flex flex-col gap-2.5">
                  <span className="text-[10px] font-black uppercase text-gray-700 tracking-[0.2em] italic">Accumulated Capital</span>
                  <span className="text-4xl font-black text-white tabular-nums drop-shadow-5xl scale-y-110 tracking-[-0.05em] italic">
                    ${val.toLocaleString()}
                  </span>
                </div>
                <div className="w-full h-2 bg-white/[0.05] rounded-full overflow-hidden shadow-inner relative">
                  <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.5, ease: 'circOut' }} className="h-full bg-brand-primary shadow-glow shadow-brand-primary/80" />
                  <div className="absolute inset-0 bg-white/10 mix-blend-overlay" />
                </div>
            </div>
        )
    }
    return null
}

export default function BalanceChart({ transactions }) {
    const containerRef = useRef(null)
    const isInView = useInView(containerRef, { once: true, amount: 0.1 })

    const data = useMemo(() => {
        if (!transactions || transactions.length === 0) return []
        const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date))
        let currentBalance = 0
        const result = sorted.map(t => {
            currentBalance += t.type === 'income' ? t.amount : -t.amount
            return { date: t.date, balance: currentBalance }
        })
        
        const grouped = result.reduce((acc, curr) => {
            acc[curr.date] = curr.balance
            return acc
        }, {})
        
        return Object.entries(grouped).map(([date, balance]) => ({ date, balance }))
    }, [transactions])

    if (data.length === 0) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center opacity-40 gap-8 grayscale">
                <div className="p-8 rounded-full bg-white/[0.02] border border-white/5 text-gray-700 animate-float">
                  <Activity size={50} strokeWidth={1} />
                </div>
                <p className="text-[10px] font-black uppercase text-gray-500 tracking-[0.5em] italic shadow-inner">Static Data Flux : No Cycles Detected</p>
            </div>
        )
    }

    return (
        <div ref={containerRef} className="w-full h-full select-none cursor-crosshair relative group/chart">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                        </linearGradient>
                        <filter id="shadow-line" height="200%">
                          <feGaussianBlur in="SourceAlpha" stdDeviation="15" />
                          <feOffset dx="0" dy="10" result="offsetblur" />
                          <feFlood floodColor="#4f46e5" floodOpacity="0.4" />
                          <feComposite in2="offsetblur" operator="in" />
                          <feMerge>
                            <feMergeNode />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                    </defs>
                    <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="rgba(255,255,255,0.03)" />
                    <XAxis 
                        dataKey="date" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#4b5563', fontSize: 11, fontWeight: 900, letterSpacing: '0.2em' }}
                        dy={20}
                        fontFamily="Outfit"
                        textAnchor="middle"
                        interval="preserveStartEnd"
                    />
                    <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#4b5563', fontSize: 11, fontWeight: 900, letterSpacing: '0.1em' }}
                        tickFormatter={(value) => `$${(value/1000).toFixed(0)}k`}
                        fontFamily="Outfit"
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(79, 70, 229, 0.4)', strokeWidth: 4, strokeDasharray: '6 6' }} />
                    <Area 
                        type="monotone" 
                        dataKey="balance" 
                        stroke="#4f46e5" 
                        strokeWidth={6}
                        fillOpacity={1} 
                        fill="url(#colorBalance)" 
                        animationDuration={isInView ? 3500 : 0}
                        dot={false}
                        activeDot={{ r: 14, fill: '#4f46e5', stroke: 'rgba(255,255,255,0.4)', strokeWidth: 5, shadow: '0 0 30px rgba(79,70,229,1)' }}
                        filter="url(#shadow-line)"
                    />
                </AreaChart>
            </ResponsiveContainer>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-primary/[0.02] blur-[150px] rounded-full z-[-1] opacity-0 group-hover/chart:opacity-100 transition-opacity duration-[2s]" />
        </div>
    )
}