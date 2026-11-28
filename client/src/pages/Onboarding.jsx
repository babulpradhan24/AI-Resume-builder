import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Onboarding = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const nextUrl = location.state?.nextUrl || '/app';

  return (
    <div className="min-h-[calc(100vh-70px)] bg-white dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
        
        {/* Left Side: Steps */}
        <div className="flex-1 max-w-xl">
          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-12">
            Just three<br />easy steps
          </h1>

          <div className="space-y-10 mb-12">
            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold text-xl shrink-0 mt-1">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Fill in your details</h3>
                <p className="text-slate-600 dark:text-slate-400 mt-1 text-lg">Use our dedicated forms to effortlessly enter your education, experience, and projects.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold text-xl shrink-0 mt-1">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Customize perfectly</h3>
                <p className="text-slate-600 dark:text-slate-400 mt-1 text-lg">Adjust granular typography settings to flawlessly fit everything onto a single page.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold text-xl shrink-0 mt-1">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Analyze and Export</h3>
                <p className="text-slate-600 dark:text-slate-400 mt-1 text-lg">Run the AI analyzer to boost your ATS score, then download your pristine PDF instantly!</p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate(nextUrl)}
            className="w-full max-w-sm bg-rose-500 hover:bg-rose-600 text-white rounded-full py-4 text-xl font-bold transition-all shadow-lg hover:shadow-xl active:scale-95"
          >
            Next
          </button>

          <p className="text-sm text-slate-500 dark:text-slate-500 mt-6 max-w-sm">
            By clicking "Next" or "Just three easy steps", you agree to our <a href="#" className="text-blue-600 dark:text-blue-400 underline font-medium">Terms of Use</a> and <a href="#" className="text-blue-600 dark:text-blue-400 underline font-medium">Privacy Policy</a>.
          </p>
        </div>

        {/* Right Side: Graphic Illustration */}
        <div className="flex-1 relative hidden md:flex items-center justify-center">
          {/* Background Blob/Circle */}
          <div className="absolute w-96 h-96 bg-amber-200 dark:bg-amber-600/30 rounded-full -z-10"></div>
          
          {/* CV Mockup */}
          <div className="bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 rounded-lg shadow-2xl p-6 w-80 h-[500px] relative transform rotate-2">
            <div className="w-1/2 h-4 bg-slate-300 dark:bg-slate-600 rounded mb-4"></div>
            <div className="w-1/3 h-2 bg-slate-200 dark:bg-slate-700 rounded mb-8"></div>
            
            <div className="space-y-4">
              <div>
                <div className="w-1/4 h-3 bg-indigo-200 dark:bg-indigo-900/50 rounded mb-2"></div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded mb-1"></div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded mb-1"></div>
                <div className="w-5/6 h-2 bg-slate-100 dark:bg-slate-700 rounded"></div>
              </div>
              
              <div>
                <div className="w-1/4 h-3 bg-emerald-200 dark:bg-emerald-900/50 rounded mb-2"></div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded mb-1"></div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded mb-1"></div>
                <div className="w-4/5 h-2 bg-slate-100 dark:bg-slate-700 rounded"></div>
              </div>
            </div>

            {/* Little floating spellcheck/AI widget mockup */}
            <div className="absolute -left-12 bottom-20 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 w-48 transform -rotate-2">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold">AI</div>
                <span className="font-bold text-sm text-slate-800 dark:text-slate-200">Analyzer active</span>
              </div>
              <div className="w-full h-1 bg-slate-100 dark:bg-slate-700 rounded mb-1"></div>
              <div className="w-3/4 h-1 bg-slate-100 dark:bg-slate-700 rounded mb-3"></div>
              <div className="w-full h-6 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-[10px] text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center">
                Score: 95%
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Onboarding;
