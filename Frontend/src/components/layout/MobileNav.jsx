import React from 'react';
import { DialogLayer } from '../common/DialogLayer';
import { Brand } from '../common/Brand';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { navigationSelectors } from '../../store/selectors/navigationSelectors';

export const MobileNav = ({ isOpen, onClose }) => {
  const { logout } = useAuth();
  const { sidebarPreferences } = useData();

  const navItems = navigationSelectors.getVisibleNavigationSections(sidebarPreferences);

  return (
    <>
      {/* Mobile Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <DialogLayer label="Navigation" onClose={onClose}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="fixed top-0 bottom-0 left-0 w-72 max-w-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col z-50"
            >
              <div className="flex items-center justify-between h-16 px-5 border-b border-slate-100 dark:border-slate-800">
                <Brand />
                <button
                  aria-label="Close navigation"
                  onClick={onClose}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Workspace navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all ${isActive
                          ? 'bg-brand-50 text-brand-700 dark:bg-brand-400/15 dark:text-brand-300'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`
                      }
                    >
                      <Icon className="w-5 h-5 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    logout();
                    onClose();
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold rounded-xl text-xs"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </DialogLayer>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation Bar for quick touch controls */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800 px-2 py-2 flex items-center justify-around shadow-lg">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              aria-label={item.label}
              className={({ isActive }) =>
                `flex min-h-11 flex-col items-center justify-center p-1.5 rounded-xl transition-all ${isActive ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold mt-0.5 truncate max-w-[60px]">
                {item.label.split(' ')[0]}
              </span>
            </NavLink>
          );
        })}
      </div>
    </>
  );
};
