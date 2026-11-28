import React, { useState, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import ResumeBuilder from './pages/ResumeBuilder'
import Preview from './pages/Preview'
import Login from './pages/Login'
import Analyzer from './pages/Analyzer'
import IITKGPBuilder from './pages/IITKGPBuilder'
import IITKGPPlacementBuilder from './pages/IITKGPPlacementBuilder'
import Onboarding from './pages/Onboarding'
import TemplateSelector from './pages/TemplateSelector'
import MyResumes from './pages/MyResumes'
import Settings from './pages/Settings'
import HelpSupport from './pages/HelpSupport'

const App = () => {
  const [isAuth, setIsAuth] = useState(() => localStorage.getItem('arb_is_auth') === 'true')

  useEffect(() => {
    const syncAuth = () => setIsAuth(localStorage.getItem('arb_is_auth') === 'true')
    window.addEventListener('storage', syncAuth)
    window.addEventListener('focus', syncAuth)
    return () => {
      window.removeEventListener('storage', syncAuth)
      window.removeEventListener('focus', syncAuth)
    }
  }, [])

  const requireAuth = (element) =>
    isAuth ? element : <Navigate to='/login?state=login' replace />

  return (
    <>
      <Routes>
        {/* Public */}
        <Route path='/' element={<Home />} />
        <Route path='login' element={<Login onAuthChange={() => setIsAuth(true)} />} />

        {/* Protected — inside the sidebar Layout */}
        <Route path='app' element={requireAuth(<Layout />)}>
          <Route index element={<Dashboard />} />
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='analyzer' element={<Analyzer />} />
          <Route path='my-cvs' element={<MyResumes />} />
          <Route path='settings' element={<Settings />} />
          <Route path='help' element={<HelpSupport />} />
          <Route path='onboarding' element={<Onboarding />} />
          <Route path='builder/:resumeId' element={<ResumeBuilder />} />
          <Route path='builder-iitkgp/:resumeId' element={<IITKGPBuilder />} />
          <Route path='builder-iitkgp-placement/:resumeId' element={<IITKGPPlacementBuilder />} />
        </Route>

        {/* Template selector (full-screen, no sidebar) */}
        <Route path='app/templates' element={requireAuth(<TemplateSelector />)} />

        {/* Public preview */}
        <Route path='view/:resumeId' element={<Preview />} />

        {/* Catch-all → redirect to dashboard if auth, else login */}
        <Route path='*' element={isAuth ? <Navigate to='/app' replace /> : <Navigate to='/login' replace />} />
      </Routes>
    </>
  )
}

export default App;