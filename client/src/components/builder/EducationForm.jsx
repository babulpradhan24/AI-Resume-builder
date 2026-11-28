import React from 'react';
import FormSection from './FormSection';
import { PlusIcon, Trash2Icon } from 'lucide-react';

const EducationForm = ({ data, onChange, sectionFonts, onSectionFontChange }) => {
  const educations = data || [];

  const handleEduChange = (index, field, value) => {
    const newEducations = [...educations];
    newEducations[index] = { ...newEducations[index], [field]: value };
    onChange('education', newEducations);
  };

  const addEducation = () => {
    onChange('education', [...educations, { institution: '', degree: '', field: '', graduation_date: '', gpa: '' }]);
  };

  const removeEducation = (index) => {
    const newEducations = educations.filter((_, i) => i !== index);
    onChange('education', newEducations);
  };

  return (
    <FormSection 
      title="Education"
      fontSize={sectionFonts?.education}
      onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('education', size)}
    >
      {educations.map((edu, index) => (
        <div key={index} className="border border-slate-200 dark:border-slate-600 rounded-lg p-4 mb-4 bg-slate-50 dark:bg-slate-700/50 relative">
          <button 
            onClick={() => removeEducation(index)}
            className="absolute top-2 right-2 text-slate-400 hover:text-red-500"
          >
            <Trash2Icon className="size-5" />
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Institution / School Name</label>
              <input type="text" value={edu.institution} onChange={(e) => handleEduChange(index, 'institution', e.target.value)} className="w-full px-3 py-2" placeholder="e.g. IIT Kharagpur or ABC High School" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Degree / Exam</label>
              <input type="text" value={edu.degree} onChange={(e) => handleEduChange(index, 'degree', e.target.value)} className="w-full px-3 py-2" placeholder="e.g. B.Tech or Class XII" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Field of Study</label>
              <input type="text" value={edu.field} onChange={(e) => handleEduChange(index, 'field', e.target.value)} className="w-full px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Graduation Date</label>
              <input type="text" placeholder="e.g. 2023-05" value={edu.graduation_date} onChange={(e) => handleEduChange(index, 'graduation_date', e.target.value)} className="w-full px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">GPA / Percentage</label>
              <input type="text" value={edu.gpa} onChange={(e) => handleEduChange(index, 'gpa', e.target.value)} className="w-full px-3 py-2" placeholder="e.g. 9.10/10 or 95%" />
            </div>
          </div>
        </div>
      ))}
      
      <button 
        onClick={addEducation}
        className="w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed border-indigo-200 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors font-medium"
      >
        <PlusIcon className="size-5" /> Add Education
      </button>
    </FormSection>
  );
};

export default EducationForm;
