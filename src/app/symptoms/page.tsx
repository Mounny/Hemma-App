'use client';

import { useEffect, useState } from 'react';
import { useSymptomStore } from '@/store/symptomStore';
import { useDayStore } from '@/store/dayStore';
import { useTransformationStore } from '@/store/transformationStore';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

/* ------------------------------------------------------------------ */
/*  Symptom Slider Component                                           */
/* ------------------------------------------------------------------ */
function SymptomSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  const percentage = ((value - 1) / 9) * 100;

  return (
    <div className="flex flex-col gap-3 pb-3 border-b border-white/50 last:border-0 last:pb-0">
      <div className="flex flex-col items-center justify-center">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</span>
        <span className="text-2xl font-bold tracking-tight text-blue-600 mt-1">
          {value === 1 ? '1 - None' : value === 10 ? '10 - Severe' : value}
        </span>
      </div>
      <input
        type="range"
        min={1}
        max={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-3 w-full cursor-pointer rounded-full slider-custom"
        style={{
          background: `linear-gradient(to right, #1D4ED8 0%, #1D4ED8 ${percentage}%, #e2e8f0 ${percentage}%, #e2e8f0 100%)`
        }}
      />
      <div className="flex justify-between px-1 text-[10px] font-medium uppercase tracking-wider text-slate-400">
        <span>None</span>
        <span>Mild</span>
        <span>Moderate</span>
        <span>Severe</span>
      </div>
    </div>
  );
}

const SYMPTOM_CONFIG = [
  { key: 'bloating', label: 'Bloating & Indigestion', color: '#818cf8' },
  { key: 'jointPain', label: 'Joint Pain & Stiffness', color: '#fbbf24' },
  { key: 'waterRetention', label: 'Water Retention', color: '#38bdf8' },
  { key: 'fatigue', label: 'Fatigue', color: '#94a3b8' },
  { key: 'sugarCravings', label: 'Sugar Cravings', color: '#f43f5e' },
] as const;

export default function SymptomsPage() {
  const { today, loadFromStorage, setSymptom, getHistory } = useSymptomStore();
  const { currentDay } = useDayStore();
  const { loadFromStorage: loadSize, logSize, getLatestSize } = useTransformationStore();

  const [mounted, setMounted] = useState(false);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    loadFromStorage();
    loadSize();
    setMounted(true);
  }, [loadFromStorage, loadSize]);

  // Build chart data
  useEffect(() => {
    if (!mounted) return;
    const history = getHistory();
    // Last 7 days
    const daysArray = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d;
    });

    const data = daysArray.map((d) => {
      const dateKey = d.toISOString().split('T')[0];
      const dayLabel = d.toLocaleDateString('en', { weekday: 'short' });
      const entry = history.find((h) => h.date === dateKey);

      return {
        name: dayLabel,
        bloating: entry?.bloating || null,
        jointPain: entry?.jointPain || null,
        waterRetention: entry?.waterRetention || null,
        fatigue: entry?.fatigue || null,
        sugarCravings: entry?.sugarCravings || null,
      };
    });

    setChartData(data);
  }, [mounted, today, getHistory]);

  if (!mounted) return null;

  return (
    <div className="flex flex-col gap-6 pt-2">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
          HemmApp Journal
        </h2>
        <p className="mt-1 text-sm text-slate-400 dark:text-slate-400 transition-colors duration-500">
          Track inflammation markers daily
        </p>
      </div>

      {/* Sliders Card */}
      <div className="flex flex-col gap-3 rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 p-6 transition-all duration-300">
        {SYMPTOM_CONFIG.map(({ key, label }) => (
          <SymptomSlider
            key={key}
            label={label}
            value={today[key]}
            onChange={(val) => setSymptom(key, val)}
          />
        ))}
      </div>

      {/* Chart Card */}
      <div className="rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 p-6 transition-all duration-300">
        <h3 className="mb-4 text-center text-[11px] font-bold uppercase tracking-wider text-slate-400">
          7-Day Trend
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#64748b' }}
                dy={10}
              />
              <YAxis
                domain={[0, 10]}
                ticks={[0, 2, 4, 6, 8, 10]}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#64748b' }}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: 'none',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                  fontSize: '12px',
                }}
              />
              <Legend
                iconType="circle"
                wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }}
              />
              {SYMPTOM_CONFIG.map(({ key, label, color }) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={label}
                  stroke={color}
                  strokeWidth={2}
                  dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  connectNulls
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transformation Card */}
      {currentDay >= 61 && (
        <div className="animate-fade-in rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 p-6 transition-all duration-300">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-blue-600">
                  <path d="M15.98 1.804a1 1 0 0 0-1.96 0l-.24 1.192a.75.75 0 0 1-.584.585l-1.192.24a1 1 0 0 0 0 1.958l1.192.24a.75.75 0 0 1 .585.585l.24 1.192a1 1 0 0 0 1.958 0l.24-1.192a.75.75 0 0 1 .585-.585l1.192-.24a1 1 0 0 0 0-1.958l-1.192-.24a.75.75 0 0 1-.585-.585l-.24-1.192Z" />
                  <path fillRule="evenodd" d="M7.618 2.062a2.3 2.3 0 0 1 2.766 0l1.794 1.346c.162.122.348.21.546.26l2.164.54a2.3 2.3 0 0 1 1.764 2.146l.115 2.228c.01.218.062.43.15.626l.95 2.103a2.3 2.3 0 0 1-.803 2.684l-1.57.94c-.168.101-.318.232-.442.386l-1.258 1.574a2.3 2.3 0 0 1-2.091.865l-2.023-.336a1.35 1.35 0 0 0-.442 0l-2.023.336a2.3 2.3 0 0 1-2.091-.865L3.87 16.32a1.35 1.35 0 0 0-.442-.385l-1.57-.942a2.3 2.3 0 0 1-.803-2.684l.95-2.102a1.349 1.349 0 0 0 .15-.626l.115-2.228a2.3 2.3 0 0 1 1.764-2.146l2.164-.541a1.35 1.35 0 0 0 .546-.261l1.794-1.344h.08Z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Visible Transformation
              </h3>
            </div>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-600">
              Unlocked
            </span>
          </div>

          <p className="mb-4 text-xs leading-relaxed text-slate-500">
            Log your clothing size once a week to track your progress physically without jumping on a scale.
          </p>

          <div className="grid grid-cols-6 gap-2">
            {['XXL', 'XL', 'L', 'M', 'S', 'XS'].map((size) => {
              const latestSize = getLatestSize();
              const isSelected = latestSize === size;
              return (
                <button
                  key={size}
                  onClick={() => logSize(today.date, size)}
                  className={`flex h-10 w-full items-center justify-center rounded-xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-blue-500 bg-blue-500 text-white shadow-sm shadow-blue-200 dark:shadow-none'
                      : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-400'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>

          {getLatestSize() && (
            <p className="mt-4 animate-fade-in text-center text-[10px] font-bold uppercase tracking-wider text-blue-500">
              Current Size: {getLatestSize()}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
