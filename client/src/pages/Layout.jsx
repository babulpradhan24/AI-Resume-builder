import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

const Layout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className='flex min-h-screen bg-gray-50/50 dark:bg-slate-900 transition-colors'>
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${isCollapsed ? 'ml-20' : 'ml-64'}`}>
        <Navbar />
        <main className='flex-1 overflow-x-hidden'>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout