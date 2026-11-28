import React from 'react';
import { TypeIcon } from 'lucide-react';

const FormSection = ({ title, children, fontSize, onFontSizeChange }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">{title}</h2>
        {onFontSizeChange && (
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-600">
            <TypeIcon className="size-4 text-slate-500" />
            <input 
              type="range" 
              min="8" 
              max="16" 
              step="0.5"
              value={fontSize || 11.5} 
              onChange={(e) => onFontSizeChange(parseFloat(e.target.value))}
              className="w-20 h-1.5 bg-slate-300 rounded-lg appearance-none cursor-pointer dark:bg-slate-600"
              title={`Section Font Size: ${fontSize || 11.5}px`}
            />
            <span className="text-xs font-mono text-slate-600 dark:text-slate-300 min-w-[2.5rem]">
              {fontSize || 11.5}px
            </span>
          </div>
        )}
      </div>
      {children}
    </div>
  );
};

export default FormSection;
