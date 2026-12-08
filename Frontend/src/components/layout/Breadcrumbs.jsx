import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PanelsTopLeft, ChevronRight } from 'lucide-react';
import { NAVIGATION_SECTIONS } from '../../features/settings/utils/navigationPreferenceUtils';

export const Breadcrumbs = () => {
  const { pathname } = useLocation();
  const page = NAVIGATION_SECTIONS.find(item => item.path === pathname || '/app' + item.path === pathname);
  return (
    <nav aria-label="Breadcrumb" className="workspace-crumb">
      <Link to="/" aria-label="Workspace dashboard"><PanelsTopLeft size={16} /><span>Workspace</span></Link>
      <ChevronRight size={13} aria-hidden="true" />
      <strong aria-current="page">{page?.label || 'Settings'}</strong>
    </nav>
  );
};
