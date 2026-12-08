import React from 'react';

export const PageHeading = ({ title, description }) => (
  <div className="page-heading">
    <h1>{title}</h1>
    {description && <p>{description}</p>}
  </div>
);
