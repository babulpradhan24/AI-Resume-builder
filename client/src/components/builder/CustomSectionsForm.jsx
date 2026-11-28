import React from 'react';
import FormSection from './FormSection';
import { PlusIcon, TrashIcon } from 'lucide-react';

const CustomSectionsForm = ({ data = [], onChange, sectionFonts, onSectionFontChange }) => {
  const addSection = () => {
    onChange('custom_sections', [...data, { id: Math.random().toString(36).substr(2, 9), title: 'CUSTOM SECTION', content: '' }]);
  };

  const updateSection = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange('custom_sections', updated);
  };

  const deleteSection = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange('custom_sections', updated);
  };

  return (
    <FormSection title="Custom Sections" defaultOpen={false} sectionKey="custom_sections" sectionFonts={sectionFonts} onSectionFontChange={onSectionFontChange}>
      <div className="space-y-4">
        {data.map((section, index) => (
          <div key={section.id || index} className="p-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl relative group">
            <button
              onClick={() => deleteSection(index)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
            >
              <TrashIcon className="w-5 h-5" />
            </button>
            <div className="space-y-4 pr-8">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Section Title</label>
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => updateSection(index, 'title', e.target.value)}
                  className="w-full px-3 py-2 outline-none focus:ring border border-gray-300 focus:ring-blue-500 focus:border-blue-500 rounded-lg dark:bg-slate-800 dark:border-slate-600 dark:text-white"
                  placeholder="e.g. Certifications, Languages, Awards"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Content</label>
                <textarea
                  value={section.content}
                  onChange={(e) => updateSection(index, 'content', e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 outline-none focus:ring border border-gray-300 focus:ring-blue-500 focus:border-blue-500 rounded-lg dark:bg-slate-800 dark:border-slate-600 dark:text-white"
                  placeholder="Describe the items in this section..."
                />
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={addSection}
          className="w-full py-3 flex items-center justify-center gap-2 text-indigo-600 dark:text-indigo-400 border-2 border-dashed border-indigo-200 dark:border-indigo-800 hover:border-indigo-400 dark:hover:border-indigo-600 rounded-xl transition-colors font-medium"
        >
          <PlusIcon className="w-5 h-5" />
          Add Custom Section
        </button>
      </div>
    </FormSection>
  );
};

export default CustomSectionsForm;
