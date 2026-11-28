import React from 'react';
import FormSection from './FormSection';

const FONTS = [
  { name: 'Times New Roman', value: '"Times New Roman", Times, serif' },
  { name: 'Arial', value: 'Arial, Helvetica, sans-serif' },
  { name: 'Calibri', value: 'Calibri, "Segoe UI", sans-serif' },
  { name: 'Garamond', value: 'Garamond, serif' },
  { name: 'Georgia', value: 'Georgia, serif' },
  { name: 'Helvetica', value: 'Helvetica, Arial, sans-serif' }
];

const DesignSettings = ({ resumeData, onChange }) => {
  const currentFont = resumeData?.font_family || '"Times New Roman", Times, serif';
  const currentSize = resumeData?.font_size || 11.5;
  const currentImageSize = resumeData?.image_size || 85;

  const handleFontFamilyChange = (e) => {
    onChange('font_family', e.target.value);
  };

  const handleFontSizeChange = (e) => {
    onChange('font_size', parseFloat(e.target.value));
  };

  const handleImageSizeChange = (e) => {
    onChange('image_size', parseInt(e.target.value, 10));
  };

  return (
    <FormSection title="Design & Typography">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Font Family</label>
          <select 
            value={currentFont} 
            onChange={handleFontFamilyChange}
            className="w-full px-3 py-2 outline-none focus:ring border border-gray-300 focus:ring-blue-500 focus:border-blue-500 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
          >
            {FONTS.map(font => (
              <option key={font.name} value={font.value}>{font.name}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Font Size ({currentSize}px)
          </label>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500">9px</span>
            <input 
              type="range" 
              min="9" 
              max="14" 
              step="0.5"
              value={currentSize} 
              onChange={handleFontSizeChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <span className="text-xs text-gray-500">14px</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Profile Photo Size ({currentImageSize}px)
          </label>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500">50px</span>
            <input 
              type="range" 
              min="50" 
              max="120" 
              step="1"
              value={currentImageSize} 
              onChange={handleImageSizeChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <span className="text-xs text-gray-500">120px</span>
          </div>
        </div>
      </div>
    </FormSection>
  );
};

export default DesignSettings;
