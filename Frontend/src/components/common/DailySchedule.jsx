import React from 'react';
import { CalendarDays, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DailySchedule = ({ classes, weekday }) => (
  <section className="surface-card daily-schedule">
    <div className="panel-head"><div><h2>Today's classes</h2><p>{weekday} · {classes.length} scheduled</p></div>
      <Link to="/routine" className="icon-control" aria-label="View class routine"><ArrowUpRight size={17} /></Link>
    </div>
    {classes.length > 0 ? <ol className="class-timeline">
      {classes.map(item => <li key={item.id || [item.courseId, item.startTime, item.room].join('-')}>
        <div className="timeline-times"><strong>{item.startTime}</strong><span>{item.endTime}</span></div>
        <div className="timeline-course"><small>{item.courseId}</small><strong>{item.courseTitle || item.courseId}</strong>
          {item.room && <span><MapPin size={12} /> {item.room}</span>}
        </div>
      </li>)}
    </ol> : <div className="panel-empty"><CalendarDays size={25} /><p>No classes scheduled for today.</p><Link className="text-action" to="/routine">View weekly routine <ArrowUpRight size={14} /></Link></div>}
  </section>
);
