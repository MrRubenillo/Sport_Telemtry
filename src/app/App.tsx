import React, { useState, useEffect } from 'react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';
import { Activity, ArrowUp, Zap, User } from 'lucide-react';
import { motion } from 'motion/react';

const INITIAL_CHART_DATA = Array.from({ length: 40 }, (_, i) => ({
  time: i,
  value: Math.sin(i / 2) * 5 + Math.random() * 2 + 10,
}));

function Gauge({ percentage }: { percentage: number }) {
  const radius = 70;
  const stroke = 14;
  const circumference = 2 * Math.PI * radius;
  // Dashboard gauge: 270 degrees (3/4 circle)
  const angle = 270;
  const arcLength = (circumference * angle) / 360;
  const dashOffset = arcLength - (percentage / 100) * arcLength;
  const strokeDasharray = `${arcLength} ${circumference}`;

  let color = 'text-green-500';
  if (percentage > 85) color = 'text-red-500';
  else if (percentage > 60) color = 'text-yellow-400';

  return (
    <div className="relative flex flex-col items-center justify-center my-4">
      <svg className="w-52 h-52 drop-shadow-xl" style={{ transform: 'rotate(135deg)' }}>
        {/* Background track */}
        <circle
          cx="104"
          cy="104"
          r={radius}
          fill="none"
          stroke="currentColor"
          className="text-slate-800/80"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
        />
        {/* Progress track */}
        <circle
          cx="104"
          cy="104"
          r={radius}
          fill="none"
          stroke="currentColor"
          className={`${color} transition-all duration-700 ease-in-out`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={dashOffset}
        />
      </svg>
      {/* Value inside gauge */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-2">
        <span className="text-6xl font-black tracking-tighter text-white drop-shadow-md">
          {percentage}
        </span>
        <span className="text-xs font-bold tracking-widest text-slate-400 uppercase mt-1">
          % Load
        </span>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="bg-slate-900 rounded-[28px] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-800/80 flex flex-col justify-between h-40 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none transform scale-150 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <div className="flex justify-between items-start z-10">
        <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700/50 shadow-inner">
          {icon}
        </div>
      </div>
      <div className="z-10">
        <p className="text-4xl font-black text-white tracking-tight">{value}</p>
        <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">{title}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [load, setLoad] = useState(72);
  const [chartData, setChartData] = useState(INITIAL_CHART_DATA);
  const [jumps, setJumps] = useState(42);
  const [sprints, setSprints] = useState(18);

  useEffect(() => {
    // Simulate live telemetry data coming in
    const interval = setInterval(() => {
      setLoad((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.min(100, Math.max(0, prev + delta));
      });

      setChartData((prev) => {
        const newData = [...prev.slice(1)];
        const lastVal = prev[prev.length - 1].value;
        const nextVal = lastVal + (Math.random() * 4 - 2);
        newData.push({ time: prev[prev.length - 1].time + 1, value: Math.max(0, nextVal) });
        return newData;
      });

      if (Math.random() > 0.85) setJumps((j) => j + 1);
      if (Math.random() > 0.9) setSprints((s) => s + 1);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex justify-center pb-10 selection:bg-sky-500/30 font-sans">
      <div className="w-full max-w-[420px] px-5 py-6 space-y-6 flex flex-col">
        
        {/* Top Header */}
        <header className="flex items-center justify-between pt-2 pb-2">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 rounded-full flex items-center justify-center border border-sky-500/30 shadow-lg shadow-sky-500/10">
              <span className="text-sky-400 font-black text-xl italic tracking-tighter">#10</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold tracking-tight text-white leading-tight">Alex Morgan</h1>
              <p className="text-sm font-semibold text-slate-400 mt-0.5">Futsal Pro • Forward</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2.5 bg-slate-900/80 px-3.5 py-2 rounded-full border border-slate-800/80 shadow-md">
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.7)]"
            />
            <span className="text-[10px] font-black tracking-widest text-green-400 uppercase">Live</span>
          </div>
        </header>

        {/* Main KPI Card */}
        <section className="bg-slate-900 rounded-[32px] p-7 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-800/80 flex flex-col items-center relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-sky-500/5 blur-[60px] rounded-full pointer-events-none" />

          <div className="w-full flex items-center justify-between mb-2 z-10">
            <h2 className="text-sm font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
              <Activity className="w-4 h-4 text-sky-400" />
              Player Load
            </h2>
            <span className="text-xs font-bold px-2.5 py-1 bg-slate-800 text-slate-300 rounded-lg">Match</span>
          </div>

          <Gauge percentage={load} />

          {/* Mini Stats Footer inside KPI */}
          <div className="w-full grid grid-cols-3 gap-2 mt-4 pt-5 border-t border-slate-800/60 z-10">
            <div className="text-center bg-slate-950/30 rounded-2xl py-3 px-1 border border-slate-800/50">
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1 tracking-wider">Heart</p>
              <p className="text-lg font-black text-white">164<span className="text-[10px] font-medium text-slate-500 ml-0.5">bpm</span></p>
            </div>
            <div className="text-center bg-slate-950/30 rounded-2xl py-3 px-1 border border-slate-800/50">
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1 tracking-wider">Dist</p>
              <p className="text-lg font-black text-white">4.2<span className="text-[10px] font-medium text-slate-500 ml-0.5">km</span></p>
            </div>
            <div className="text-center bg-slate-950/30 rounded-2xl py-3 px-1 border border-slate-800/50">
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1 tracking-wider">Top Spd</p>
              <p className="text-lg font-black text-white">28.4<span className="text-[10px] font-medium text-slate-500 ml-0.5">km/h</span></p>
            </div>
          </div>
        </section>

        {/* Secondary Metric Cards */}
        <section className="grid grid-cols-2 gap-4">
          <MetricCard
            title="Jumps"
            value={jumps}
            icon={<ArrowUp className="w-7 h-7 text-sky-400" />}
          />
          <MetricCard
            title="Sprints"
            value={sprints}
            icon={<Zap className="w-7 h-7 text-yellow-400" />}
          />
        </section>

        {/* Bottom Section - Live Acceleration */}
        <section className="bg-slate-900 rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-800/80 relative overflow-hidden">
           <div className="absolute bottom-0 left-0 w-full h-1/2 bg-sky-500/5 blur-[40px] rounded-full pointer-events-none" />
           
          <div className="flex items-center justify-between mb-6 relative z-10">
            <h2 className="text-sm font-bold text-slate-300 uppercase tracking-widest">Live Acceleration</h2>
            <span className="text-[10px] font-bold px-2 py-1 bg-slate-800/80 text-slate-400 uppercase tracking-wider rounded-md border border-slate-700/50">Last 60s</span>
          </div>
          
          <div className="h-32 w-full -ml-2 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.6}/>
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#38bdf8"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorWave)"
                  isAnimationActive={false} // Custom animation handled by state updates
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

      </div>
    </div>
  );
}
