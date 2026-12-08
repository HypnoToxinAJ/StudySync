import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const StatCard = ({ title, value, subtext, icon: Icon, color = 'indigo', onClick, actionLabel }) => {
  const Card = onClick ? motion.button : motion.div;
  const tone = { emerald: 'mint', amber: 'peach', cyan: 'blue' }[color] || '';
  return (
    <Card type={onClick ? 'button' : undefined} onClick={onClick} whileHover={onClick ? { y: -2 } : undefined}
      className="surface-card overview-stat" title={actionLabel}>
      <span className="stat-label">{Icon && <span className={'tone-icon ' + tone}><Icon size={17} /></span>}{title}
        {onClick && <ArrowUpRight className="stat-arrow" size={14} aria-hidden="true" />}
      </span>
      <strong>{value}</strong>
      {subtext && <span className="stat-caption">{subtext}</span>}
      {actionLabel && <span className="sr-only">{actionLabel}</span>}
    </Card>
  );
};
