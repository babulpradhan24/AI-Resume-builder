import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, LayoutDashboardIcon, BrainIcon, FileTextIcon, LayoutTemplateIcon, SettingsIcon, HelpCircleIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import Logo from './Logo';

const Sidebar = ({ isCollapsed = false, setIsCollapsed = () => {} }) => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Dashboard', path: '/app', icon: LayoutDashboardIcon },
    { name: 'Analyzer', path: '/app/analyzer', icon: BrainIcon },
    { name: 'My CVs', path: '/app/my-cvs', icon: FileTextIcon },
    { name: 'Templates', path: '/app/templates', icon: LayoutTemplateIcon },
    { name: 'Settings', path: '/app/settings', icon: SettingsIcon },
    { name: 'Help & Support', path: '/app/help', icon: HelpCircleIcon },
  ];

  return (
    <aside className={`h-screen bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 flex flex-col fixed left-0 top-0 transition-all duration-300 z-20 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className={`p-6 flex items-center ${isCollapsed ? 'justify-center px-0' : ''}`}>
        <Link to="/app" className="flex items-center gap-2">
          <Logo className="w-8 h-8 shrink-0" />
          {!isCollapsed && (
            <span className="text-xl font-bold text-slate-900 dark:text-white truncate">
              C<span className="text-green-500">V</span>ora
            </span>
          )}
        </Link>
      </div>

      <nav className={`flex-1 space-y-1 mt-4 overflow-y-auto ${isCollapsed ? 'px-3' : 'px-4'}`}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path) && item.path !== '/app');
          // For Dashboard (/app), exactly match /app
          const isDashboardActive = item.path === '/app' && location.pathname === '/app';
          const finalIsActive = item.path === '/app' ? isDashboardActive : isActive;

          return (
            <Link
              key={item.name}
              to={item.path}
              title={isCollapsed ? item.name : undefined}
              className={`flex items-center ${isCollapsed ? 'justify-center p-3' : 'gap-3 px-4 py-3'} rounded-xl transition-colors text-sm font-medium ${
                finalIsActive
                  ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${finalIsActive ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`} />
              {!isCollapsed && <span className="truncate">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-slate-800 mt-auto flex justify-center">
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)} 
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 transition-colors w-full flex justify-center"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
           {isCollapsed ? <ChevronRightIcon className="w-5 h-5 shrink-0" /> : <ChevronLeftIcon className="w-5 h-5 shrink-0" />}
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
