import React, { useState, useEffect } from 'react';
import { analyzeResume, fetchResumes } from '../api/index.js';
import { dummyResumeData } from '../assets/assets.js';
import { BrainIcon, UploadCloudIcon, CheckCircleIcon, AlertTriangleIcon, InfoIcon, FileTextIcon } from 'lucide-react';

const Analyzer = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('upload');
  const [existingResumes, setExistingResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState('');

  useEffect(() => {
    const loadResumes = async () => {
      try {
        const data = await fetchResumes();
        setExistingResumes(data);
      } catch {
        setExistingResumes(dummyResumeData);
      }
    };
    loadResumes();
  }, []);

  const handleAnalyzeFile = async (e) => {
    e.preventDefault();
    if (!file) { setError('Please select a CV file first.'); return; }
    setLoading(true); setError(''); setResult(null);
    try {
      const formData = new FormData();
      formData.append('resumeFile', file);
      const data = await analyzeResume(formData);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to analyze CV. Make sure the backend server is running.');
    } finally { setLoading(false); }
  };

  const handleAnalyzeExisting = async (e) => {
    e.preventDefault();
    if (!selectedResumeId) { setError('Please select a CV to analyze.'); return; }
    setLoading(true); setError(''); setResult(null);
    try {
      const resume = existingResumes.find(r => r._id === selectedResumeId);
      const formData = new FormData();
      formData.append('resumeData', JSON.stringify(resume));
      const data = await analyzeResume(formData);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to analyze CV. Make sure the backend server is running.');
    } finally { setLoading(false); }
  };

  // Score is 0-100 from AI
  const getScoreColor = (score) => {
    if (score >= 75) return 'text-emerald-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreRing = (score) => {
    if (score >= 75) return 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/30';
    if (score >= 50) return 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900/30';
    return 'border-red-400 bg-red-50 dark:bg-red-900/30';
  };

  // Safely get arrays regardless of AI response field names
  const getWeaknesses = (r) => r.weaknesses || r.feedback?.weaknesses || [];
  const getImprovements = (r) => r.improvements || r.suggestions || r.feedback?.missingKeywords || [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 min-h-screen">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
          <BrainIcon className="size-4" /> AI-Powered Analysis
        </div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">CV Analyzer</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">Upload your CV or select one you've built — our AI will score it out of 100 and give actionable feedback.</p>
      </div>

      {/* Mode Toggle */}
      <div className="flex justify-center mb-8">
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
          <button
            onClick={() => { setMode('upload'); setResult(null); setError(''); }}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'upload' ? 'bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            <UploadCloudIcon className="size-4 inline mr-2" />Upload File
          </button>
          <button
            onClick={() => { setMode('existing'); setResult(null); setError(''); }}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'existing' ? 'bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            <FileTextIcon className="size-4 inline mr-2" />My CVs
          </button>
        </div>
      </div>

      {/* Upload Mode */}
      {mode === 'upload' && (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <form onSubmit={handleAnalyzeFile} className="flex flex-col items-center">
            <label htmlFor="resume-upload" className="w-full max-w-md cursor-pointer">
              <div className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all ${file ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' : 'border-slate-300 dark:border-slate-600 hover:border-purple-400 bg-slate-50 dark:bg-slate-700/50'}`}>
                <UploadCloudIcon className={`size-12 mb-3 transition-colors ${file ? 'text-purple-600 dark:text-purple-400' : 'text-slate-400'}`} />
                <p className="font-medium text-slate-700 dark:text-slate-300 text-center">
                  {file ? file.name : 'Click to upload your CV (PDF, DOCX)'}
                </p>
                {file && <p className="text-sm text-purple-500 mt-1">{(file.size / 1024).toFixed(1)} KB</p>}
              </div>
              <input id="resume-upload" type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => { setFile(e.target.files[0]); setResult(null); }} />
            </label>
            {error && (
              <div className="mt-4 w-full max-w-md">
                <p className="text-red-500 text-sm font-medium mb-2">{error}</p>
                {error.includes('My CVs') && (
                  <button
                    type="button"
                    onClick={() => { setMode('existing'); setError(''); setFile(null); setResult(null); }}
                    className="text-sm bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-4 py-2 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors font-medium"
                  >
                    → Switch to "My CVs" and analyze from there
                  </button>
                )}
              </div>
            )}
            <button type="submit" disabled={loading || !file} className="mt-6 bg-purple-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-purple-700 disabled:bg-purple-300 dark:disabled:bg-purple-800 disabled:cursor-not-allowed transition-colors w-full max-w-md flex flex-col justify-center items-center gap-1">
              {loading ? (
                <>
                  <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Analyzing...</span>
                  <span className="text-xs font-normal opacity-70">Image PDFs may take 15-30 seconds (OCR)</span>
                </>
              ) : 'Analyze My CV'}
            </button>
          </form>
        </div>
      )}

      {/* Existing Resume Mode */}
      {mode === 'existing' && (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <form onSubmit={handleAnalyzeExisting} className="flex flex-col items-center">
            {existingResumes.length === 0 ? (
              <p className="text-slate-400 dark:text-slate-500 py-8">No CVs found. Create one first!</p>
            ) : (
              <div className="w-full max-w-md space-y-3 mb-6">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Select a CV to analyze:</p>
                {existingResumes.map((r) => (
                  <label key={r._id} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedResumeId === r._id ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' : 'border-slate-200 dark:border-slate-600 hover:border-purple-300 dark:hover:border-purple-500'}`}>
                    <input type="radio" name="existingResume" value={r._id} checked={selectedResumeId === r._id} onChange={() => { setSelectedResumeId(r._id); setResult(null); }} className="accent-purple-600" />
                    <div>
                      <p className="font-medium text-slate-800 dark:text-white">{r.title}</p>
                      <p className="text-xs text-slate-400">{r.personal_info?.profession || 'No profession set'}</p>
                    </div>
                  </label>
                ))}
              </div>
            )}
            {error && <p className="text-red-500 mt-2 text-sm font-medium">{error}</p>}
            <button type="submit" disabled={loading || !selectedResumeId} className="bg-purple-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-purple-700 disabled:bg-purple-300 dark:disabled:bg-purple-800 disabled:cursor-not-allowed transition-colors w-full max-w-md flex justify-center items-center gap-2">
              {loading ? (<><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Analyzing...</>) : 'Analyze Selected CV'}
            </button>
          </form>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="text-center py-12">
          <BrainIcon className="size-16 text-purple-400 mx-auto mb-4 animate-bounce" />
          <p className="text-lg font-medium text-purple-600 dark:text-purple-400 animate-pulse">Our AI is reading your CV...</p>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          {/* Score Header */}
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-750 border-b border-slate-200 dark:border-slate-700 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Analysis Complete</h2>
              <p className="text-slate-500 dark:text-slate-400">Here's how your CV stacks up.</p>
            </div>
            <div className={`flex items-center gap-4 px-6 py-4 rounded-2xl border-2 ${getScoreRing(result.score)}`}>
              <span className="text-slate-500 dark:text-slate-400 font-medium text-sm">ATS Score</span>
              <span className={`text-5xl font-black ${getScoreColor(result.score)}`}>
                {result.score}<span className="text-2xl text-slate-400">/100</span>
              </span>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Weaknesses */}
            {getWeaknesses(result).length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
                  <AlertTriangleIcon className="text-yellow-500 size-5" /> Weaknesses
                </h3>
                <ul className="space-y-3">
                  {getWeaknesses(result).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg border border-yellow-100 dark:border-yellow-800">
                      <span className="text-yellow-600 mt-0.5 font-bold">!</span>
                      <span className="text-slate-700 dark:text-slate-300 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Improvements */}
            {getImprovements(result).length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
                  <CheckCircleIcon className="text-green-500 size-5" /> How to Improve
                </h3>
                <ul className="space-y-3">
                  {getImprovements(result).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-100 dark:border-green-800">
                      <span className="text-green-600 mt-0.5 font-bold">✓</span>
                      <span className="text-slate-700 dark:text-slate-300 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* ATS Keywords tip */}
            <div className="md:col-span-2">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-xl p-4 flex items-start gap-3">
                <InfoIcon className="text-blue-500 size-5 mt-0.5 shrink-0" />
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-blue-700 dark:text-blue-300">ATS Tip: </span>
                  Make sure your resume uses standard section headers (Experience, Education, Skills) and includes industry-specific keywords from the job description you're targeting.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analyzer;
