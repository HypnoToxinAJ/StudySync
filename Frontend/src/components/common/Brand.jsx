import React from 'react';

export const Brand = ({ compact = false }) => (
  <span className="brand-lockup" aria-label="StudySync">
    <span className="brand-mark" aria-hidden="true">
      <img src="/studysync-logo.png" alt="" />
    </span>
    {!compact && <span aria-hidden="true">StudySync</span>}
  </span>
);
