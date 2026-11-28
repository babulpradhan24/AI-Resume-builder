import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, MoreVertical, Trash2, Edit3, BarChart2, Clock, Search, X } from 'lucide-react';
import { fetchResumes, deleteResume as apiDeleteResume } from '../api/index.js';
import { dummyResumeData } from '../assets/assets';

const MyResumes = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchResumes();
        setResumes(data);
      } catch {
        setResumes(dummyResumeData);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Delete this CV permanently?')) return;
    try {
      await apiDeleteResume(id);
      setResumes(prev => prev.filter(r => r._id !== id));
    } catch {
      alert('Failed to delete CV. Please try again.');
    }
    setOpenMenuId(null);
  };

  const getBuilderPath = (resume) => {
    if (resume.title?.includes('IIT KGP Placement')) return `/app/builder-iitkgp-placement/${resume._id}`;
    if (resume.title?.includes('IIT KGP')) return `/app/builder-iitkgp/${resume._id}`;
    return `/app/builder/${resume._id}`;
  };

  const filtered = resumes.filter(r =>
    r.title?.toLowerCase().includes(search.toLowerCase()) ||
    r.personal_info?.name?.toLowerCase().includes(search.toLowerCase()) ||
    r.personal_info?.profession?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My CVs</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {resumes.length} CV{resumes.length !== 1 ? 's' : ''} in your library
          </p>
        </div>
        <button
          onClick={() => navigate('/app/dashboard')}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Create New CV
        </button>
      </div>

      {/* Search */}
      {resumes.length > 0 && (
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search CVs..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-gray-900 dark:text-white"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p>Loading your CVs...</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && filtered.length === 0 && (
        <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl p-16 text-center">
          <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-green-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {search ? 'No CVs match your search' : 'No CVs yet'}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            {search ? 'Try a different search term.' : 'Create your first CV to get started.'}
          </p>
          {!search && (
            <button
              onClick={() => navigate('/app/dashboard')}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors"
            >
              Create My First CV
            </button>
          )}
        </div>
      )}

      {/* CV Grid */}
      {!loading && filtered.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((resume, idx) => (
            <div
              key={resume._id || idx}
              className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl p-5 hover:shadow-md transition-all hover:border-green-200 dark:hover:border-green-800/50 group relative"
            >
              {/* Card header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 shrink-0 group-hover:scale-105 transition-transform">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                      {resume.title || 'Untitled CV'}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                      {resume.personal_info?.name || resume.personal_info?.profession || 'No details yet'}
                    </p>
                  </div>
                </div>

                {/* 3-dot menu */}
                <div className="relative shrink-0">
                  <button
                    onClick={e => { e.stopPropagation(); setOpenMenuId(openMenuId === resume._id ? null : resume._id); }}
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                  {openMenuId === resume._id && (
                    <div className="absolute right-0 top-full mt-1 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-xl rounded-xl py-1 w-36 z-20">
                      <button
                        onClick={() => navigate(getBuilderPath(resume))}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => navigate('/app/analyzer')}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700"
                      >
                        <BarChart2 className="w-3.5 h-3.5" /> Analyze
                      </button>
                      <button
                        onClick={e => handleDelete(e, resume._id)}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50 dark:border-slate-700">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock className="w-3.5 h-3.5" />
                  {resume.updatedAt
                    ? new Date(resume.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
                    : 'Just created'}
                </div>
                <button
                  onClick={() => navigate(getBuilderPath(resume))}
                  className="text-xs font-semibold text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 flex items-center gap-1 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit CV
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Click outside to close menu */}
      {openMenuId && (
        <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
      )}
    </div>
  );
};

export default MyResumes;
