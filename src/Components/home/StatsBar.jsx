import React from 'react';

const STATS = [
{ value: '50+', label: 'Student Members' },
{ value: '12', label: 'Partner Schools' },
{ value: '14', label: 'Native Species' }];


export default function StatsBar() {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3">
        {STATS.map((s, i) =>
        <div
          key={s.label}
          className={`py-10 px-4 md:px-8 ${i !== 0 ? 'md:border-l border-border' : ''}`}>
          
            <div className="font-display text-4xl md:text-5xl text-forest">{s.value}</div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-muted-foreground mt-2">
              {s.label}
            </div>
          </div>
        )}
      </div>
    </section>);

}