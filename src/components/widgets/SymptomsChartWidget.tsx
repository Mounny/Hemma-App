'use client';

import { useEffect, useState } from 'react';
import { useSymptomStore } from '@/store/symptomStore';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const SYMPTOM_CONFIG = [
  { key: 'bloating', label: 'Bloating & Indigestion', color: '#818cf8' },
  { key: 'jointPain', label: 'Joint Pain & Stiffness', color: '#fbbf24' },
  { key: 'waterRetention', label: 'Water Retention', color: '#38bdf8' },
  { key: 'fatigue', label: 'Fatigue', color: '#94a3b8' },
  { key: 'sugarCravings', label: 'Sugar Cravings', color: '#f43f5e' },
] as const;

export default function SymptomsChartWidget() {
  const { today, loadFromStorage, getHistory } = useSymptomStore();
  const [mounted, setMounted] = useState(false);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    loadFromStorage();
    setMounted(true);
  }, [loadFromStorage]);

  useEffect(() => {
    if (!mounted) return;
    const history = getHistory();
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
    <div className="h-48 md:h-64 w-full px-2">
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
            ticks={[0, 5, 10]}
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
              backgroundColor: 'rgba(255,255,255,0.95)',
              color: '#000',
            }}
          />
          {SYMPTOM_CONFIG.map(({ key, label, color }) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              name={label}
              stroke={color}
              strokeWidth={2}
              dot={{ r: 3, strokeWidth: 2, fill: '#fff' }}
              activeDot={{ r: 5, strokeWidth: 0 }}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
