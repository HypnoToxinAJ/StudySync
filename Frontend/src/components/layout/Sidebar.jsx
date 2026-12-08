import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LogOut, PanelLeftClose, PanelLeftOpen, Settings2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { UserAvatar } from '../common/UserAvatar';
import { Brand } from '../common/Brand';
import { navigationSelectors } from '../../store/selectors/navigationSelectors';

export const Sidebar = ({ isCollapsed, onToggle }) => {
  const { user, logout } = useAuth();
  const { activeAlerts = [], sidebarPreferences } = useData();
  const navItems = navigationSelectors.getVisibleNavigationSections(sidebarPreferences);
  const linkClass = ({ isActive }) => 'rail-link' + (isActive ? ' is-current' : '');
  return (
    <aside className={'workspace-rail' + (isCollapsed ? ' is-narrow' : '')}>
      <Link to="/" className="rail-brand"><Brand compact={isCollapsed} /></Link>
      <div className="rail-group">
        {!isCollapsed && <span>Workspace</span>}
        <button onClick={onToggle} className="icon-control" aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {isCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>
      <nav className="rail-links" aria-label="Workspace navigation">
        {navItems.map(({path, label, icon: Icon}) => (
          <NavLink key={path} to={path} end={path === '/'} aria-label={label} title={isCollapsed ? label : undefined} className={linkClass}>
            <Icon size={18} />
            {!isCollapsed && <span>{label}</span>}
            {!isCollapsed && path === '/' && activeAlerts.length > 0 && <small>{activeAlerts.length}</small>}
          </NavLink>
        ))}
      </nav>
      <div className="rail-bottom">
        <NavLink to="/settings" aria-label="Settings" title="Settings" className={linkClass}><Settings2 size={18} />{!isCollapsed && 'Settings'}</NavLink>
        <div className="rail-account">
          <Link to="/settings" aria-label="Open profile settings"><UserAvatar user={user} size="sm" /></Link>
          {!isCollapsed && <>
            <div className="min-w-0 flex-1"><strong>{user?.name || 'Student'}</strong><span>{user?.semester || user?.department}</span></div>
            <button onClick={logout} className="icon-control" aria-label="Sign out"><LogOut size={15} /></button>
          </>}
        </div>
      </div>
    </aside>
  );
};
