import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Bell, Moon, Sun, Shield, Trash2, LogOut,
  ChevronRight, Monitor, Globe, Mail
} from 'lucide-react';

const Settings = () => {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem('arb_current_user') || 'null');
  const user = storedUser || { name: 'User', email: '' };

  const [darkMode, setDarkMode] = useState(() => document.documentElement.classList.contains('dark'));
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [language, setLanguage] = useState('English');

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('arb_is_auth');
    localStorage.removeItem('arb_current_user');
    navigate('/login');
    window.location.reload();
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      handleLogout();
    }
  };

  const Section = ({ title, children }) => (
    <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl overflow-hidden mb-6">
      <div className="px-6 py-4 border-b border-gray-50 dark:border-slate-700">
        <h2 className="font-semibold text-gray-900 dark:text-white">{title}</h2>
      </div>
      <div className="divide-y divide-gray-50 dark:divide-slate-700/50">
        {children}
      </div>
    </div>
  );

  const Row = ({ icon: Icon, label, description, children }) => (
    <div className="flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-slate-700 flex items-center justify-center text-gray-500 dark:text-gray-400">
          <Icon className="w-4 h-4" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
          {description && <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{description}</p>}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );

  const Toggle = ({ checked, onChange }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${checked ? 'bg-green-500' : 'bg-gray-200 dark:bg-slate-600'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );

  return (
    <div className="p-8 max-w-2xl mx-auto w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile */}
      <Section title="Profile">
        <Row icon={User} label="Name" description={user.name || 'Not set'}>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </Row>
        <Row icon={Mail} label="Email" description={user.email || 'Not set'}>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </Row>
      </Section>

      {/* Appearance */}
      <Section title="Appearance">
        <Row
          icon={darkMode ? Moon : Sun}
          label="Dark Mode"
          description={darkMode ? 'Currently using dark theme' : 'Currently using light theme'}
        >
          <Toggle checked={darkMode} onChange={toggleDarkMode} />
        </Row>
        <Row icon={Monitor} label="Interface Density" description="Comfortable">
          <span className="text-xs text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded-lg">Default</span>
        </Row>
      </Section>

      {/* Notifications */}
      <Section title="Notifications">
        <Row icon={Bell} label="Email Notifications" description="Receive tips and CV score updates">
          <Toggle checked={emailNotifs} onChange={() => setEmailNotifs(!emailNotifs)} />
        </Row>
        <Row icon={Globe} label="Language" description="Interface language">
          <select
            value={language}
            onChange={e => setLanguage(e.target.value)}
            className="text-sm bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg px-3 py-1.5 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Spanish</option>
          </select>
        </Row>
      </Section>

      {/* Account */}
      <Section title="Account">
        <Row icon={Shield} label="Privacy Policy" description="View our data usage policy">
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </Row>
        <div className="px-6 py-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full text-left text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-slate-700 flex items-center justify-center text-gray-500 dark:text-gray-400">
              <LogOut className="w-4 h-4" />
            </div>
            <span className="ml-0">Log Out</span>
          </button>
        </div>
        <div className="px-6 py-4">
          <button
            onClick={handleDeleteAccount}
            className="flex items-center gap-3 w-full text-left text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-700 transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500">
              <Trash2 className="w-4 h-4" />
            </div>
            Delete Account
          </button>
        </div>
      </Section>

      <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-4">
        CVora v1.0 · Built with ❤️ for IIT KGP
      </p>
    </div>
  );
};

export default Settings;
