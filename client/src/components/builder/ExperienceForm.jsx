import React, { useState } from 'react';
import FormSection from './FormSection';
import { PlusIcon, Trash2Icon } from 'lucide-react';
import { enhanceText } from '../../api/index.js';

const ExperienceForm = ({ data, onChange, sectionFonts, onSectionFontChange }) => {
  const experiences = data || [];
  const [generatingIndex, setGeneratingIndex] = useState(null);

  const handleGenerateDescription = async (index) => {
    const currentText = experiences[index].description;
    if (!currentText || currentText.trim().length < 5) {
      alert("Please enter some basic points first.");
      return;
    }
    setGeneratingIndex(index);
    try {
      const response = await enhanceText({ text: currentText, fieldType: 'experience' });
      handleExpChange(index, 'description', response.enhancedText);
    } catch (error) {
      console.error(error);
      alert("Failed to generate AI description.");
    } finally {
      setGeneratingIndex(null);
    }
  };

  const handleExpChange = (index, field, value) => {
    const newExperiences = [...experiences];
    newExperiences[index] = { ...newExperiences[index], [field]: value };
    onChange('experience', newExperiences);
  };

  const addExperience = () => {
    onChange('experience', [...experiences, { company: '', position: '', start_date: '', end_date: '', description: '', is_current: false }]);
  };

  const removeExperience = (index) => {
    const newExperiences = experiences.filter((_, i) => i !== index);
    onChange('experience', newExperiences);
  };

  return (
    <FormSection 
      title="Professional Experience"
      fontSize={sectionFonts?.experience}
      onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('experience', size)}
    >
      {experiences.map((exp, index) => (
        <div key={index} className="border border-slate-200 dark:border-slate-600 rounded-lg p-4 mb-4 bg-slate-50 dark:bg-slate-700/50 relative">
          <button 
            onClick={() => removeExperience(index)}
            className="absolute top-2 right-2 text-slate-400 hover:text-red-500"
          >
            <Trash2Icon className="size-5" />
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Company</label>
              <input type="text" value={exp.company} onChange={(e) => handleExpChange(index, 'company', e.target.value)} className="w-full px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Position</label>
              <input type="text" value={exp.position} onChange={(e) => handleExpChange(index, 'position', e.target.value)} className="w-full px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Start Date</label>
              <input type="text" placeholder="e.g. 2021-05" value={exp.start_date} onChange={(e) => handleExpChange(index, 'start_date', e.target.value)} className="w-full px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">End Date</label>
              <input type="text" placeholder="e.g. 2023-08 or Present" value={exp.end_date} onChange={(e) => handleExpChange(index, 'end_date', e.target.value)} className="w-full px-3 py-2" disabled={exp.is_current} />
            </div>
            <div className="col-span-1 md:col-span-2 flex items-center gap-2">
              <input type="checkbox" checked={exp.is_current} onChange={(e) => handleExpChange(index, 'is_current', e.target.checked)} id={`current-${index}`} />
              <label htmlFor={`current-${index}`} className="text-sm text-slate-700 dark:text-slate-300">I currently work here</label>
            </div>
            <div className="col-span-1 md:col-span-2">
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
                <button 
                  onClick={() => handleGenerateDescription(index)}
                  disabled={generatingIndex === index}
                  className="text-xs bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors disabled:opacity-50"
                >
                  {generatingIndex === index ? "⏳ Generating..." : "✨ Generate with AI"}
                </button>
              </div>
              <textarea rows={4} value={exp.description} onChange={(e) => handleExpChange(index, 'description', e.target.value)} placeholder="Enter a rough description, then click Generate with AI..." className="w-full px-3 py-2"></textarea>
            </div>
          </div>
        </div>
      ))}
      
      <button 
        onClick={addExperience}
        className="w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed border-indigo-200 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors font-medium"
      >
        <PlusIcon className="size-5" /> Add Experience
      </button>
    </FormSection>
  );
};

export default ExperienceForm;
