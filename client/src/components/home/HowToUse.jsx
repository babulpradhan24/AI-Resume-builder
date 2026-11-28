import React from 'react';
import Title from './Title';
import { PenTool, SlidersHorizontal, Brain, ArrowDownToLine } from 'lucide-react';

const steps = [
  {
    icon: <PenTool className="size-8 text-blue-600 dark:text-blue-400" />,
    title: '1. Input Your Data',
    description: 'Quickly fill out dedicated forms for your education, work experience, coursework, and extra-curricular activities.',
    color: 'bg-blue-100 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800'
  },
  {
    icon: <SlidersHorizontal className="size-8 text-violet-600 dark:text-violet-400" />,
    title: '2. Customize Typography',
    description: 'Use our precision sliders to individually adjust the font size of each section to perfectly fit your content onto a single page.',
    color: 'bg-violet-100 dark:bg-violet-900/30 border-violet-200 dark:border-violet-800'
  },
  {
    icon: <Brain className="size-8 text-orange-600 dark:text-orange-400" />,
    title: '3. Analyze & Optimize',
    description: 'Run our built-in AI Analyzer to score your CV against specific job descriptions and uncover missing keywords instantly.',
    color: 'bg-orange-100 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800'
  },
  {
    icon: <ArrowDownToLine className="size-8 text-green-600 dark:text-green-400" />,
    title: '4. Download PDF',
    description: 'With one click, bypass the browser print dialog and securely download a flawless, A4-compliant PDF of your resume.',
    color: 'bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800'
  }
];

const HowToUse = () => {
  return (
    <div id="how-to-use" className="flex flex-col items-center my-20 px-4 scroll-mt-12">
      <div className="flex items-center gap-2 text-sm text-indigo-600 bg-indigo-400/10 border border-indigo-200 rounded-full px-6 py-1.5 mb-2">
        <SlidersHorizontal width={14} />
        <span>Step-by-Step Guide</span>
      </div>
      
      <Title title='How It Works' description='Building a world-class academic resume has never been this streamlined and precise.' />

      <div className="max-w-6xl w-full mx-auto mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center relative group">
              
              {/* Connector Line (hidden on mobile, visible on lg) */}
              {index !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-[2px] bg-gradient-to-r from-slate-200 to-slate-100 dark:from-slate-700 dark:to-slate-800 -z-10"></div>
              )}

              <div className={`w-24 h-24 rounded-full flex items-center justify-center border-4 ${step.color} shadow-sm group-hover:scale-105 transition-transform duration-300 bg-white dark:bg-slate-800 z-10`}>
                {step.icon}
              </div>
              
              <h3 className="mt-6 text-xl font-bold text-slate-800 dark:text-slate-100">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed px-2">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowToUse;
