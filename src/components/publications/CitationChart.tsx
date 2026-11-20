import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Publication } from '@/types';

export default function CitationChart({ pub }: { pub: Publication }) {
  const data = [
    { name: 'Citations', value: pub.citationCount },
    { name: 'Impact Factor', value: pub.impactFactor * 10 }, // Scale for visualization
  ];

  return (
    <div className="h-64 w-full bg-gray-50 p-6 rounded-2xl border border-gray-100">
      <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-text/30 mb-6">Metrics Visualization</h4>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" tick={{ fontSize: 10, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '1rem', border: 'none' }} />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#3b82f6'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
