import React from 'react';
import Title from './Title';
import { InfoIcon, CodeIcon, ShieldCheckIcon, LightbulbIcon } from 'lucide-react';

const AboutProject = () => {
  return (
    <div id="about-project" className="flex flex-col items-center my-20 px-4 scroll-mt-12">
      <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-400/10 border border-indigo-200 rounded-full px-6 py-1.5 mb-2">
        <InfoIcon width={14} />
        <span>About CVora</span>
      </div>
      
      <Title title='The Story Behind The Project' description='Learn about the vision, technology, and purpose driving CVora forward.' />

      <div className="max-w-5xl w-full mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Side: Text content */}
        <div className="space-y-6 text-slate-700 dark:text-slate-300 text-lg leading-relaxed">
          <p>
            CVora was born out of a simple frustration: creating a perfectly formatted academic resume should not require spending hours fighting with Microsoft Word margins or clunky online editors. 
          </p>
          <p>
            We specifically designed this platform to bridge the gap between <strong className="text-indigo-600 dark:text-indigo-400">strict institutional formatting constraints</strong> (like the rigorous IIT Kharagpur standard) and <strong className="text-violet-600 dark:text-violet-400">modern web technology</strong>.
          </p>
          <p>
            By leveraging powerful AI analysis and granular typography controls, CVora empowers students and professionals to build incredibly precise, ATS-optimized, single-page resumes in a fraction of the time.
          </p>
        </div>

        {/* Right Side: Grid of core values/tech */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow">
            <CodeIcon className="size-8 text-blue-500 mb-4" />
            <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Modern Tech Stack</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Built with React, Tailwind CSS v4, and Node.js for lightning-fast performance.</p>
          </div>
          
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow">
            <ShieldCheckIcon className="size-8 text-emerald-500 mb-4" />
            <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Privacy First</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Your resume data is securely stored and never shared with third parties.</p>
          </div>

          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow sm:col-span-2">
            <LightbulbIcon className="size-8 text-amber-500 mb-4" />
            <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Continuous Innovation</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">We constantly push updates, refining our AI analyzer and PDF generation engines to ensure you always have the competitive edge in the job market.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutProject;
