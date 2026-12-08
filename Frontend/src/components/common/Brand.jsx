import React from 'react';
import { Layers3 } from 'lucide-react';

export const Brand = ({ compact = false }) => (
  <span className="brand-lockup" aria-label="StudySync">
    <span className="brand-mark" aria-hidden="true"><Layers3 size={22} strokeWidth={2.2} /></span>
    {!compact && <span aria-hidden="true">StudySync</span>}
  </span>
);
