import React from 'react';
import { ArrowUpRight, ChartNoAxesColumnIncreasing, Clock3, Timer, BookOpen } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { initialFocusData, initialRoutines } from '../../data/mockData';

const sessions = initialFocusData.history.map(({ date, minutes }) => ({
  day: new Date(date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' }),
  minutes,
}));
const peakMinutes = Math.max(...sessions.map(session => session.minutes));
const periodFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
const samplePeriod = periodFormat.formatRange(
  new Date(initialFocusData.history[0].date + 'T12:00:00'),
  new Date(initialFocusData.history.at(-1).date + 'T12:00:00')
);
const sampleClass = initialRoutines[0];

export const WorkspacePreview = ({ onExplore }) => (
  <aside className="auth-preview" aria-label="Sample student workspace">
    <div className="orbital-art" aria-hidden="true" />
    <div className="preview-intro">
      <div className="preview-kicker"><span className="preview-dot" /> Demo workspace</div>
      <h2>Your semester,<br /><em>at a glance.</em></h2>
    </div>
    <div className="preview-sheet">
      <div className="preview-chart-title">
        <span className="sample-icon"><ChartNoAxesColumnIncreasing size={18} /></span>
        <h3>Focus activity</h3>
        <span className="sample-period">{samplePeriod}</span>
      </div>
      <div className="preview-number"><strong>{initialFocusData.totalMinutesThisWeek / 60}<small>h</small></strong><span>study time</span></div>
      <div className="preview-plot" role="img" aria-label={sessions.map(s => s.day + ' ' + s.minutes + ' minutes').join(', ')}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={sessions} margin={{top: 5, right: 0, bottom: 0, left: 0}} barCategoryGap="22%">
            <CartesianGrid stroke="#dfdbe8" strokeDasharray="3 5" vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: '#605c6d', fontSize: 11 }} height={25} tickMargin={7} />
            <Tooltip cursor={{ fill: '#ede8f7' }} formatter={n => [n + ' min', 'Focus time']} contentStyle={{ color: '#2b2634', background: '#fff', border: '1px solid #ded9e9', borderRadius: 12, fontSize: 12 }} />
            <Bar dataKey="minutes" radius={[6,6,0,0]} maxBarSize={40} isAnimationActive={false}>
              {sessions.map(s => <Cell key={s.day} fill={s.minutes === peakMinutes ? '#7159b4' : '#aa96d1'} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="preview-foot"><Timer size={15} /> {initialFocusData.sessionsCompletedThisWeek} sessions completed</div>
    </div>
    <div className="preview-class">
      <span className="sample-icon"><BookOpen size={19} /></span>
      <div><small>{sampleClass.courseId} · Class routine</small><strong>{sampleClass.courseTitle}</strong></div>
      <span className="sample-time"><Clock3 size={13} />{sampleClass.startTime}</span>
    </div>
    <button type="button" onClick={onExplore} className="preview-link">Explore the demo workspace <ArrowUpRight size={16} /></button>
  </aside>
);
