import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowUpRight, ChartSpline } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

export const AcademicTrend = ({ records }) => {
  const [metric, setMetric] = useState('gpa');
  const gradient = 'grade' + useId().replace(/:/g, '');
  const reducedMotion = useReducedMotion();
  const isGpa = metric === 'gpa';
  const label = isGpa ? 'Semester GPA' : 'Completed credits';
  const axisStart = Math.max(0, Math.min(3.5, Math.floor(Math.min(...records.map(r => r.gpa)) * 2) / 2));
  return (
    <section className="surface-card trend-card">
      <div className="panel-head">
        <div><h2>Academic performance</h2><p>Across completed semesters</p></div>
        <div className="metric-switch" aria-label="Chart metric">
          {['gpa', 'credits'].map(key => <button type="button" key={key} aria-pressed={metric === key} onClick={() => setMetric(key)}>
            {key === 'gpa' ? 'GPA' : 'Credits'}
          </button>)}
        </div>
      </div>
      {records.length ? <>
        <div className="chart-legend"><i aria-hidden="true" />{label}</div>
        <div className="trend-plot">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart accessibilityLayer data={records} margin={{ top: 7, right: 10, left: -24, bottom: 0 }}>
              <defs><linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={.27} /><stop offset="100%" stopColor="var(--accent)" stopOpacity={.015} /></linearGradient></defs>
              <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 5" />
              <XAxis dataKey="index" tickFormatter={index => 'Sem ' + index} axisLine={false} tickLine={false} tickMargin={9} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
              <YAxis domain={isGpa ? [axisStart,4] : [0,'auto']} tickFormatter={v => isGpa ? v.toFixed(2) : v} axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
              <Tooltip labelFormatter={(_, points) => points?.[0]?.payload?.fullName || points?.[0]?.payload?.name} formatter={v => [isGpa ? Number(v).toFixed(2) : v,label]}
                contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, fontSize: 12 }} />
              <Area type="linear" dataKey={metric} name={label} stroke="var(--accent)" strokeWidth={2.5} fill={'url(#' + gradient + ')'} dot={{ r: 3.5, strokeWidth: 2, fill: 'var(--surface)' }} isAnimationActive={!reducedMotion} animationDuration={200} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <table className="sr-only"><caption>{label} by semester</caption><tbody>{records.map(r => <tr key={r.index}><th>{r.fullName || r.name}</th><td>{r[metric]}</td></tr>)}</tbody></table>
      </> : <div className="panel-empty"><ChartSpline size={26} /><p>Your semester trend appears when results are available.</p><Link className="text-action" to="/cgpa">Open academic results <ArrowUpRight size={14} /></Link></div>}
    </section>
  );
};
