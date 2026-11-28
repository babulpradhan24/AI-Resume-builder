import React, { useState } from 'react';
import FormSection from './FormSection';
import { PlusIcon, Trash2Icon } from 'lucide-react';
import { enhanceText } from '../../api/index.js';

// Reusable AI-enhanced textarea section
const AITextareaField = ({ label, value, onChange, placeholder, rows = 5, fieldType }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!value || value.trim().length < 5) {
      alert('Please enter a few points first before generating.');
      return;
    }
    setIsGenerating(true);
    try {
      const response = await enhanceText({ text: value, fieldType: fieldType || 'general' });
      onChange(response.enhancedText);
    } catch (err) {
      console.error(err);
      alert('Failed to generate AI suggestion.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="text-xs bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors disabled:opacity-50"
        >
          {isGenerating ? '⏳ Generating...' : '✨ Generate with AI'}
        </button>
      </div>
      <textarea
        rows={rows}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2"
        placeholder={placeholder}
      ></textarea>
    </div>
  );
};

const IITKGPExtraForms = ({ resumeData, onChange, sectionFonts, onSectionFontChange }) => {
  const handleTextChange = (field, value) => {
    onChange(field, value);
  };

  const pors = resumeData.por || [];
  const customSections = resumeData.custom_sections || [];
  const [generatingPorIndex, setGeneratingPorIndex] = useState(null);

  const handlePorChange = (index, field, value) => {
    const newPors = [...pors];
    newPors[index] = { ...newPors[index], [field]: value };
    onChange('por', newPors);
  };

  const handleGeneratePorDescription = async (index) => {
    const currentText = pors[index].description;
    if (!currentText || currentText.trim().length < 5) {
      alert('Please enter some basic points first.');
      return;
    }
    setGeneratingPorIndex(index);
    try {
      const response = await enhanceText({ text: currentText, fieldType: 'experience' });
      handlePorChange(index, 'description', response.enhancedText);
    } catch (err) {
      console.error(err);
      alert('Failed to generate AI description.');
    } finally {
      setGeneratingPorIndex(null);
    }
  };

  const addPor = () => {
    onChange('por', [...pors, { position: '', organization: '', date: '', description: '' }]);
  };

  const removePor = (index) => {
    const newPors = pors.filter((_, i) => i !== index);
    onChange('por', newPors);
  };

  const handleCustomSectionChange = (index, field, value) => {
    const newSections = [...customSections];
    newSections[index] = { ...newSections[index], [field]: value };
    onChange('custom_sections', newSections);
  };

  const addCustomSection = () => {
    onChange('custom_sections', [...customSections, { id: Math.random().toString(36).substr(2, 9), title: 'CUSTOM SECTION', content: '' }]);
  };

  const removeCustomSection = (index) => {
    const newSections = customSections.filter((_, i) => i !== index);
    onChange('custom_sections', newSections);
  };

  return (
    <>
      {/* Skills and Expertise */}
      <FormSection
        title="Skills and Expertise"
        fontSize={sectionFonts?.iitkgp_skills}
        onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('iitkgp_skills', size)}
      >
        <AITextareaField
          label="List your skills (bullet points). Use **bold** for categories."
          value={resumeData.iitkgp_skills}
          onChange={(val) => handleTextChange('iitkgp_skills', val)}
          placeholder="- **Programming Languages:** C | C++ | Python | JavaScript"
          fieldType="skills"
        />
      </FormSection>

      {/* Awards and Achievements */}
      <FormSection
        title="Awards and Achievements"
        fontSize={sectionFonts?.awards}
        onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('awards', size)}
      >
        <AITextareaField
          label="List your awards (bullet points). Wrap text in **asterisks** to bold."
          value={resumeData.awards}
          onChange={(val) => handleTextChange('awards', val)}
          placeholder="- Secured **All India Rank 1** in Example Exam 2020"
          fieldType="awards"
        />
      </FormSection>

      {/* Coursework Information */}
      <FormSection
        title="Coursework Information"
        fontSize={sectionFonts?.coursework}
        onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('coursework', size)}
      >
        <AITextareaField
          label="List your coursework. Use **bolding** for categories."
          value={resumeData.coursework}
          onChange={(val) => handleTextChange('coursework', val)}
          placeholder="- **Undergraduate Courses:** Programming and Data Structure, Linear Algebra"
          fieldType="coursework"
        />
      </FormSection>

      {/* Positions of Responsibility */}
      <FormSection
        title="Positions of Responsibility"
        fontSize={sectionFonts?.por}
        onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('por', size)}
      >
        {pors.map((item, index) => (
          <div key={index} className="border border-slate-200 dark:border-slate-600 rounded-lg p-4 mb-4 bg-slate-50 dark:bg-slate-700/50 relative">
            <button
              onClick={() => removePor(index)}
              className="absolute top-2 right-2 text-slate-400 hover:text-red-500"
            >
              <Trash2Icon className="size-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Position/Title</label>
                <input type="text" value={item.position} onChange={(e) => handlePorChange(index, 'position', e.target.value)} className="w-full px-3 py-2" placeholder="e.g. Secretary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Organization</label>
                <input type="text" value={item.organization} onChange={(e) => handlePorChange(index, 'organization', e.target.value)} className="w-full px-3 py-2" placeholder="e.g. E&EC Society, IIT KGP" />
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
                <input type="text" value={item.date} onChange={(e) => handlePorChange(index, 'date', e.target.value)} className="w-full px-3 py-2" placeholder="e.g. Oct 2021 - Present" />
              </div>
              <div className="col-span-1 md:col-span-2">
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Description (Bullet points)</label>
                  <button
                    onClick={() => handleGeneratePorDescription(index)}
                    disabled={generatingPorIndex === index}
                    className="text-xs bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors disabled:opacity-50"
                  >
                    {generatingPorIndex === index ? '⏳ Generating...' : '✨ Generate with AI'}
                  </button>
                </div>
                <textarea rows={3} value={item.description} onChange={(e) => handlePorChange(index, 'description', e.target.value)} className="w-full px-3 py-2" placeholder="- Organized the assimilation program..."></textarea>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={addPor}
          className="w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed border-indigo-200 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors font-medium"
        >
          <PlusIcon className="size-5" /> Add Position
        </button>
      </FormSection>

      {/* Extra Curricular Activities */}
      <FormSection
        title="Extra Curricular Activities"
        fontSize={sectionFonts?.extracurricular}
        onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('extracurricular', size)}
      >
        <AITextareaField
          label="List your extracurriculars. Use bullet points and **bold** as needed."
          value={resumeData.extracurricular}
          onChange={(val) => handleTextChange('extracurricular', val)}
          placeholder="- Bagged **Second Position** in Table Tennis Interhall 2022"
          fieldType="extracurricular"
        />
      </FormSection>

      {/* Custom Sections */}
      <FormSection
        title="Custom Sections"
        fontSize={sectionFonts?.custom_sections}
        onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('custom_sections', size)}
      >
        {customSections.map((section, index) => (
          <div key={section.id || index} className="border border-slate-200 dark:border-slate-600 rounded-lg p-4 mb-4 bg-slate-50 dark:bg-slate-700/50 relative">
            <button
              onClick={() => removeCustomSection(index)}
              className="absolute top-2 right-2 text-slate-400 hover:text-red-500"
            >
              <Trash2Icon className="size-5" />
            </button>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Section Title</label>
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => handleCustomSectionChange(index, 'title', e.target.value)}
                  className="w-full px-3 py-2 uppercase"
                  placeholder="e.g. PUBLICATIONS"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Content (Bullet points)</label>
                <textarea
                  rows={4}
                  value={section.content}
                  onChange={(e) => handleCustomSectionChange(index, 'content', e.target.value)}
                  className="w-full px-3 py-2"
                  placeholder="- Add your custom content here..."
                ></textarea>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={addCustomSection}
          className="w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed border-emerald-200 dark:border-emerald-700 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition-colors font-medium mt-2"
        >
          <PlusIcon className="size-5" /> Add Custom Section
        </button>
      </FormSection>
    </>
  );
};

export default IITKGPExtraForms;
