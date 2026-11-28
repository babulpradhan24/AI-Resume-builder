import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Upload, ArrowRight, Briefcase, GraduationCap, BarChart2,
  FileText, Eye, TrendingUp, Clock, MoreVertical, X, UploadCloud, CheckCircle2
} from 'lucide-react';
import { fetchResumes, createResume as apiCreateResume, deleteResume as apiDeleteResume } from '../api/index.js';
import { dummyResumeData } from '../assets/assets';

const Dashboard = () => {
  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState('');
  const [isStudent, setIsStudent] = useState(true);
  const [resumeFile, setResumeFile] = useState(null);
  
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem('arb_current_user') || 'null');
  const user = storedUser || { name: 'Siddharth Verma', firstName: 'Siddharth' };

  const loadAllResumes = async () => {
    try {
      const data = await fetchResumes();
      setAllResumes(data);
    } catch (error) {
      console.error("Failed to load resumes from server, using dummy data", error);
      setAllResumes(dummyResumeData);
    }
  };

  useEffect(() => {
    loadAllResumes();
  }, []);

  const createResume = async (event) => {
    event.preventDefault();
    try {
      const newResume = await apiCreateResume({ title, isStudent });
      setShowCreateResume(false);
      const savedTitle = title;
      setTitle('');
      if (isStudent) {
        // Students pick a template first
        navigate('/app/templates', { state: { resumeId: newResume._id, title: savedTitle, isStudent: true } });
      } else {
        // Non-students also pick a template first now
        navigate('/app/templates', { state: { resumeId: newResume._id, title: savedTitle, isStudent: false } });
      }
    } catch (error) {
      console.error("Failed to create resume", error);
    }
  };

  const createSpecialResume = async (specialTitle) => {
    try {
      const newResume = await apiCreateResume({ title: specialTitle });
      const nextUrl = specialTitle.includes('Placement') ? `/app/builder-iitkgp-placement/${newResume._id}` : `/app/builder-iitkgp/${newResume._id}`;
      navigate('/app/onboarding', { state: { nextUrl } });
    } catch (error) {
      console.error("Failed to create resume", error);
    }
  };

  const uploadResume = async (event) => {
    event.preventDefault();
    if (!resumeFile) return;
    try {
      const newResume = await apiCreateResume({ title: resumeFile.name.replace(/\.[^.]+$/, '') || 'Uploaded CV' });
      setShowUploadResume(false);
      setResumeFile(null);
      navigate(`/app/builder/${newResume._id}`);
    } catch (error) {
      console.error("Failed to handle upload", error);
    }
  };

  const handleDeleteResume = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this CV?')) return;
    try {
      await apiDeleteResume(id);
      setAllResumes(prev => prev.filter(r => r._id !== id));
    } catch (error) {
      console.error("Failed to delete resume", error);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            Welcome back, {user.firstName || user.name.split(' ')[0]}! <span className="text-3xl">👋</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Create, analyze, and improve your CV to land your dream job.
          </p>
        </div>
        
        {/* Mock Illustration */}
        <div className="hidden md:flex relative mt-4 md:mt-0">
          <div className="w-48 h-32 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-green-50 dark:border-green-900/30 p-4 transform rotate-6 z-0 absolute right-4 top-2 opacity-50"></div>
          <div className="w-56 h-36 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-green-100 dark:border-green-800/50 p-4 relative z-10 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-green-500">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="h-2 w-20 bg-green-100 dark:bg-green-900/50 rounded"></div>
                <div className="h-2 w-32 bg-gray-100 dark:bg-slate-700 rounded"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-700 rounded"></div>
              <div className="h-1.5 w-5/6 bg-gray-100 dark:bg-slate-700 rounded"></div>
              <div className="h-1.5 w-4/6 bg-gray-100 dark:bg-slate-700 rounded"></div>
            </div>
            <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white border-2 border-white dark:border-slate-900 shadow-lg">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Create CV */}
          <button 
            onClick={() => setShowCreateResume(true)}
            className="group relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all rounded-2xl p-6 text-left flex items-center justify-between"
          >
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-green-500 shadow-sm group-hover:scale-105 transition-transform">
                <Plus className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">Create My CV Now</h3>
                <p className="text-green-50 text-sm mt-0.5">Build a professional CV in minutes</p>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 text-white relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          </button>

          {/* Import CV */}
          <button 
            onClick={() => setShowUploadResume(true)}
            className="group bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-green-200 dark:hover:border-green-800/50 transition-all rounded-2xl p-6 text-left flex items-center justify-between shadow-sm hover:shadow"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-105 transition-transform">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Import CV</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Upload your existing resume</p>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400 group-hover:translate-x-1 transition-transform group-hover:text-green-500" />
          </button>
        </div>
      </div>

      {/* Specialized Tools */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Specialized Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button onClick={() => createSpecialResume('IIT KGP Internship CV')} className="group bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-green-200 transition-all rounded-xl p-5 text-left flex items-center justify-between shadow-sm hover:shadow">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-green-700 dark:text-green-400 text-sm">IIT KGP Internship CV</h4>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">Optimize for internship opportunities</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-green-600 dark:text-green-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </button>

          <button onClick={() => createSpecialResume('IIT KGP Placement CV')} className="group bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-green-200 transition-all rounded-xl p-5 text-left flex items-center justify-between shadow-sm hover:shadow">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-green-700 dark:text-green-400 text-sm">IIT KGP Placement CV</h4>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">Tailored for placement success</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-green-600 dark:text-green-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </button>

          <button onClick={() => navigate('/app/analyzer')} className="group bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-green-200 transition-all rounded-xl p-5 text-left flex items-center justify-between shadow-sm hover:shadow">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400">
                <BarChart2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-green-700 dark:text-green-400 text-sm">Analyze CV</h4>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">Get AI-powered feedback and suggestions</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-green-600 dark:text-green-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: FileText, label: 'Total CVs', value: allResumes.length, subtext: 'Created so far' },
          { icon: Eye, label: 'Analyzed', value: '1', subtext: 'This month' },
          { icon: TrendingUp, label: 'Avg. Score', value: '75%', subtext: 'Across all CVs' },
          { icon: Clock, label: 'Last Updated', value: allResumes.length ? '1' : '0', subtext: allResumes.length > 0 ? new Date(allResumes[0].updatedAt || Date.now()).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'}) : 'Never' }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-xl p-5 flex items-center gap-4 shadow-sm">
            <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white leading-none">{stat.value}</div>
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-1">{stat.label}</div>
              <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">{stat.subtext}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent CVs */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent CVs</h2>
            <button className="text-sm text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-800 transition-colors">
              View all
            </button>
          </div>
          
          <div className="space-y-3">
            {allResumes.length === 0 ? (
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl p-8 text-center text-gray-500 flex flex-col items-center">
                <FileText className="w-12 h-12 mb-3 text-gray-300 dark:text-slate-600" />
                <p>No CVs found. Create one to get started!</p>
              </div>
            ) : (
              allResumes.slice(0, 3).map((resume, idx) => (
                <div key={resume._id || idx} className="bg-white dark:bg-slate-800 border-l-4 border-l-green-500 border border-gray-100 dark:border-slate-700 rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white truncate max-w-[150px] sm:max-w-[300px]">{resume.title}</h4>
                        {idx === 0 && (
                          <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-medium px-2 py-0.5 rounded shrink-0">Latest</span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                        <span>Updated on {new Date(resume.updatedAt || Date.now()).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'})}</span>
                        <span className="hidden sm:inline">•</span>
                        <span className="hidden sm:inline">{idx === 0 ? '75%' : 'N/A'} Match Score</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => navigate(resume.title.includes('IIT KGP Placement') ? `/app/builder-iitkgp-placement/${resume._id}` : resume.title.includes('IIT KGP') ? `/app/builder-iitkgp/${resume._id}` : `/app/builder/${resume._id}`)}
                      className="border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap hidden sm:block"
                    >
                      View Details
                    </button>
                    <div className="relative group cursor-pointer">
                      <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-2">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                      <div className="absolute right-0 top-full mt-1 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-lg rounded-lg py-1 w-32 hidden group-hover:block z-10">
                         <button 
                           onClick={(e) => { e.stopPropagation(); navigate(resume.title.includes('IIT KGP Placement') ? `/app/builder-iitkgp-placement/${resume._id}` : resume.title.includes('IIT KGP') ? `/app/builder-iitkgp/${resume._id}` : `/app/builder/${resume._id}`) }} 
                           className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700"
                         >
                           Edit
                         </button>
                         <button 
                           onClick={(e) => handleDeleteResume(e, resume._id)} 
                           className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                         >
                           Delete
                         </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Activity */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Activity</h2>
            <button className="text-sm text-gray-600 dark:text-gray-400 hover:text-green-600 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-800 transition-colors">
              View all
            </button>
          </div>
          
          <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl p-6">
            <div className="relative pl-6 border-l border-gray-200 dark:border-slate-700 space-y-6">
              <div className="relative">
                <div className="absolute -left-[29px] top-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">IIT KGP Placement CV updated</h4>
                <p className="text-xs text-gray-500 mt-1">{new Date().toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'})} at 10:30 AM</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[29px] top-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">CV analyzed</h4>
                <p className="text-xs text-gray-500 mt-1">{new Date().toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'})} at 10:28 AM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Resume Modal */}
      {showCreateResume && (
        <form
          onSubmit={createResume}
          onClick={() => setShowCreateResume(false)}
          className='fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4'
        >
          <div onClick={(e) => e.stopPropagation()} className='relative bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-xl rounded-2xl w-full max-w-md p-8 animate-in fade-in zoom-in duration-200'>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 mb-6 mx-auto">
              <Plus className="w-6 h-6" />
            </div>
            <h2 className='text-2xl font-bold mb-2 text-center text-gray-900 dark:text-white'>Create a new CV</h2>
            <p className="text-gray-500 dark:text-gray-400 text-center text-sm mb-6">Enter a title for your new resume to get started.</p>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">CV Title</label>
                <input
                  onChange={(e) => setTitle(e.target.value)}
                  value={title}
                  type='text'
                  placeholder='e.g. Software Engineer Role'
                  className='w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all'
                  required
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Are you a student?</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 px-4 py-2.5 rounded-xl flex-1 hover:border-green-300 transition-colors">
                    <input 
                      type="radio" 
                      name="isStudent" 
                      checked={isStudent} 
                      onChange={() => setIsStudent(true)} 
                      className="text-green-500 focus:ring-green-500 w-4 h-4" 
                    />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 px-4 py-2.5 rounded-xl flex-1 hover:border-green-300 transition-colors">
                    <input 
                      type="radio" 
                      name="isStudent" 
                      checked={!isStudent} 
                      onChange={() => setIsStudent(false)} 
                      className="text-green-500 focus:ring-green-500 w-4 h-4" 
                    />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">No</span>
                  </label>
                </div>
              </div>

              <button className='w-full py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors shadow-sm hover:shadow active:scale-[0.98] mt-2'>
                Create CV
              </button>
            </div>
            
            <button
              type="button"
              className='absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition-colors'
              onClick={() => { setShowCreateResume(false); setTitle(''); }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </form>
      )}

      {/* Upload Resume Modal */}
      {showUploadResume && (
        <form
          onSubmit={uploadResume}
          onClick={() => setShowUploadResume(false)}
          className='fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4'
        >
          <div onClick={(e) => e.stopPropagation()} className='relative bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-xl rounded-2xl w-full max-w-md p-8 animate-in fade-in zoom-in duration-200'>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 mb-6 mx-auto">
              <UploadCloud className="w-6 h-6" />
            </div>
            <h2 className='text-2xl font-bold mb-2 text-center text-gray-900 dark:text-white'>Import your CV</h2>
            <p className="text-gray-500 dark:text-gray-400 text-center text-sm mb-6">Upload an existing resume to parse its content.</p>
            
            <div>
              <label htmlFor="resume-upload-input" className="block cursor-pointer">
                  <div className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-xl p-8 mb-4 transition-colors ${resumeFile ? 'border-green-500 bg-green-50 dark:bg-green-900/10' : 'border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 hover:bg-gray-100 dark:hover:bg-slate-800 hover:border-green-300'}`}>
                      {resumeFile ? (
                          <>
                            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                              <FileText className="w-5 h-5" />
                            </div>
                            <p className='text-green-700 dark:text-green-400 font-medium text-center truncate max-w-full px-4'>{resumeFile.name}</p>
                            <p className="text-xs text-green-600/70">Click to change file</p>
                          </>
                      ):(
                          <>
                          <div className="w-12 h-12 bg-white dark:bg-slate-800 shadow-sm rounded-full flex items-center justify-center text-gray-400">
                            <UploadCloud className='w-6 h-6' />
                          </div>
                          <div className="text-center">
                            <p className="font-medium text-gray-700 dark:text-gray-300">Click to upload or drag and drop</p>
                            <p className="text-xs text-gray-500 mt-1">PDF, DOCX up to 5MB</p>
                          </div>
                          </>
                      )}
                  </div>
                  <input 
                    id="resume-upload-input"
                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                    type='file'
                    accept='.pdf,.doc,.docx'
                    className='hidden'
                  />
              </label>
            </div>
            <button 
              disabled={!resumeFile}
              className='w-full py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors shadow-sm hover:shadow active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100'
            >
              Upload CV
            </button>
            <button
              type="button"
              className='absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition-colors'
              onClick={() => { setShowUploadResume(false); setResumeFile(null); }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Dashboard;
