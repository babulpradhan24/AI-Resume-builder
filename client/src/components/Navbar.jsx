import React from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOutIcon, MoonIcon, SunIcon, SearchIcon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const Navbar = () => {
  const storedUser = JSON.parse(localStorage.getItem('arb_current_user') || 'null')
  const user = storedUser || { name: 'Siddharth Verma', firstName: 'Siddharth', lastName: 'Verma' }
  const navigate = useNavigate()
  const { darkMode, toggleDarkMode } = useTheme()

  const logoutUser = () => {
    localStorage.removeItem('arb_is_auth')
    localStorage.removeItem('arb_current_user')
    navigate('/login?state=login')
  }

  const getInitials = (name) => {
    if (!name) return 'SV';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const initials = getInitials(user.name);

  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 sticky top-0 z-40'>
        <nav className='flex items-center justify-between px-8 py-4'>
          {/* Search Bar */}
          <div className="relative max-w-md w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search anything..."
              className="block w-full pl-10 pr-12 py-2 border border-gray-200 dark:border-slate-700 rounded-xl leading-5 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm transition-colors"
            />
            <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
              <kbd className="inline-flex items-center border border-gray-200 dark:border-slate-700 rounded px-2 text-xs font-sans font-medium text-gray-400 bg-white dark:bg-slate-900">
                ⌘K
              </kbd>
            </div>
          </div>
          
          <div className='flex items-center gap-6'>
            <button 
              onClick={toggleDarkMode} 
              className='p-2.5 rounded-full bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 transition-all border border-gray-100 dark:border-slate-700'
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <SunIcon className='size-4' /> : <MoonIcon className='size-4' />}
            </button>
            
            <div className='flex items-center gap-3'>
              <div className='flex flex-col items-end hidden sm:flex'>
                <span className='text-sm font-semibold text-gray-900 dark:text-white'>Hi, {user.name}</span>
                <span className='text-xs text-gray-500 dark:text-gray-400'>Welcome back!</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center font-bold text-sm border border-green-200 dark:border-green-800/30">
                {initials}
              </div>
            </div>

            <button onClick={logoutUser} className='flex items-center gap-2 text-sm bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700 px-4 py-2 rounded-xl active:scale-95 transition-all text-gray-700 dark:text-gray-300 font-medium'>
              <LogOutIcon className='size-4' />
              Logout
            </button>
          </div>
        </nav>
    </div>
  )
}

export default Navbar