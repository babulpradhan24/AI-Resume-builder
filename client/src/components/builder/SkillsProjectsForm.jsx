import React, { useState } from 'react';
import FormSection from './FormSection';
import { XIcon, PlusIcon, Trash2Icon } from 'lucide-react';

const SkillsProjectsForm = ({ resumeData, onChange, hideSkills, sectionFonts, onSectionFontChange }) => {
  const skills = resumeData?.skills || [];
  const projects = resumeData?.project || [];
  
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      onChange('skills', [...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    onChange('skills', skills.filter(s => s !== skillToRemove));
  };

  const handleProjectChange = (index, field, value) => {
    const newProjects = [...projects];
    newProjects[index] = { ...newProjects[index], [field]: value };
    onChange('project', newProjects);
  };

  const addProject = () => {
    onChange('project', [...projects, { name: '', type: '', description: '' }]);
  };

  const removeProject = (index) => {
    onChange('project', projects.filter((_, i) => i !== index));
  };

  return (
    <>
      {!hideSkills && (
        <FormSection 
          title="Skills"
          fontSize={sectionFonts?.skills}
          onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('skills', size)}
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {skills.map((skill, index) => (
              <div key={index} className="flex items-center gap-1 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-sm border border-indigo-100 dark:border-indigo-700">
                {skill}
                <button onClick={() => removeSkill(skill)} className="hover:text-indigo-900 dark:hover:text-indigo-100 rounded-full hover:bg-indigo-200 dark:hover:bg-indigo-700 p-0.5">
                  <XIcon className="size-3" />
                </button>
              </div>
            ))}
          </div>
          <form onSubmit={handleAddSkill} className="flex gap-2">
            <input 
              type="text" 
              value={newSkill} 
              onChange={(e) => setNewSkill(e.target.value)} 
              placeholder="Add a skill (e.g. React, Python)" 
              className="flex-1 px-3 py-2"
            />
            <button type="submit" className="bg-slate-800 dark:bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-slate-700 dark:hover:bg-indigo-700 transition-colors">Add</button>
          </form>
        </FormSection>
      )}

      <FormSection 
        title="Projects"
        fontSize={sectionFonts?.project}
        onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('project', size)}
      >
        {projects.map((proj, index) => (
          <div key={index} className="border border-slate-200 dark:border-slate-600 rounded-lg p-4 mb-4 bg-slate-50 dark:bg-slate-700/50 relative">
            <button 
              onClick={() => removeProject(index)}
              className="absolute top-2 right-2 text-slate-400 hover:text-red-500"
            >
              <Trash2Icon className="size-5" />
            </button>
            
            <div className="grid grid-cols-1 gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Project Name</label>
                  <input type="text" value={proj.name} onChange={(e) => handleProjectChange(index, 'name', e.target.value)} className="w-full px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Project Type/Tech Stack</label>
                  <input type="text" value={proj.type} onChange={(e) => handleProjectChange(index, 'type', e.target.value)} className="w-full px-3 py-2" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <textarea rows={3} value={proj.description} onChange={(e) => handleProjectChange(index, 'description', e.target.value)} className="w-full px-3 py-2"></textarea>
              </div>
            </div>
          </div>
        ))}
        
        <button 
          onClick={addProject}
          className="w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed border-indigo-200 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors font-medium"
        >
          <PlusIcon className="size-5" /> Add Project
        </button>
      </FormSection>
    </>
  );
};

export default SkillsProjectsForm;
