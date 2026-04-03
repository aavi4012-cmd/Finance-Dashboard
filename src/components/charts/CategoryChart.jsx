import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Sector } from 'recharts'
import { motion, AnimatePresence } from "framer-motion"
import { useMemo, useState } from "react"
import { Sparkles, PieChart as PieIcon, Activity, Box } from "lucide-react"

const COLORS = ['#4f46e5', '#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#ef4444', '#f97316', '#f59e0b', '#eab308']

const renderActiveShape = (props) => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
    
    return (
      <g>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius + 18}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          stroke="rgba(255,255,255,0.4)"
          strokeWidth={4}
          overflow="visible"
          className="drop-shadow-5xl scale-125 transition-all duration-[1300ms]"
        />
        <text 
            x={cx} 
            y={cy - 12} 
            dy={8} 
            textAnchor="middle" 
            fill="#fff" 
            className="text-[12px] font-black uppercase tracking-[0.4em] opacity-40 italic drop-shadow-5xl"
        >
          {payload.name}
        </text>
        <text 
            x={cx} 
            y={cy + 28} 
            dy={8} 
            textAnchor="middle" 
            fill="#fff" 
            className="text-3xl font-black tracking-tighter drop-shadow-5xl scale-y-110 italic italic tracking-[-0.05em]"
        >
          {`${(percent * 100).toFixed(0)}%`}
        </text>
      </g>
    );
};

export default function CategoryChart({ transactions }) {
    const [activeIndex, setActiveIndex] = useState(0)

    const data = useMemo(() => {
        if (!transactions || transactions.length === 0) return []
        const expenses = transactions.filter(t => t.type === 'expense')
        const totals = {}
        expenses.forEach(e => {
            totals[e.category] = (totals[e.category] || 0) + e.amount
        })
        return Object.entries(totals)
            .map(([name, value]) => ({ name, value }))
            .sort((a,b) => b.value - a.value)
            .slice(0, 7)
    }, [transactions])

    const onPieEnter = (_, index) => {
      setActiveIndex(index);
    };

    if (data.length === 0) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center opacity-40 gap-8 grayscale">
                <div className="p-8 rounded-full bg-white/[0.02] border border-white/5 text-gray-700 animate-float">
                  <PieIcon size={50} strokeWidth={1} />
                </div>
                <p className="text-[10px] font-black uppercase text-gray-500 tracking-[0.5em] italic shadow-inner">Resource Skew : Neutral Flow</p>
            </div>
        )
    }

    return (
        <div className="w-full h-full flex flex-col items-center justify-center relative select-none cursor-default group/skew">
            {/* AMBIENT DECORATIONS ENGINE */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover/skew:opacity-40 transition-opacity">
              <div className="w-[180px] h-[180px] rounded-full border-2 border-white/[0.04] shadow-inner shadow-brand-primary/10" />
            </div>

            <ResponsiveContainer width="100%" height="80%">
                <PieChart>
                    <Pie
                        activeIndex={activeIndex}
                        activeShape={renderActiveShape}
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={105}
                        outerRadius={140}
                        fill="#8884d8"
                        dataKey="value"
                        onMouseEnter={onPieEnter}
                        paddingAngle={10}
                        animationBegin={0}
                        animationDuration={3500}
                        stroke="none"
                        className="outline-none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="transition-all duration-1000 cursor-help outline-none hover:opacity-100 hover:scale-110" />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            {/* CUSTOM ELITE LEGEND PIPELINE */}
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 mt-14 w-full border-t border-white/[0.05] pt-12 group/leg relative z-10 px-6">
              {data.slice(0, 6).map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-5 group-hover/leg:opacity-50 hover:!opacity-100 transition-opacity cursor-default group/item">
                  <div className="w-4 h-4 rounded-lg shadow-4xl transform rotate-3 group-hover/item:rotate-[360deg] transition-all duration-1000" style={{ backgroundColor: COLORS[index % COLORS.length], border: '2px solid rgba(255,255,255,0.3)' }} />
                  <div className="flex flex-col gap-1 translate-y-1">
                    <span className="text-[11px] font-black uppercase text-gray-500 tracking-[0.35em] leading-none italic group-hover/item:text-white transition-colors">{entry.name}</span>
                    <span className="text-[10px] font-black text-gray-600 italic tracking-widest tabular-nums opacity-60 group-hover/item:opacity-100">VOL: ${entry.value.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="absolute right-[-40px] top-[-40px] opacity-[0.03]">
              <PieIcon size={180} strokeWidth={1} />
            </div>
        </div>
    )
}