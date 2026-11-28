import React, { useState } from 'react';
import FormSection from './FormSection';
import { enhanceText } from '../../api/index.js';

const SummaryForm = ({ data, onChange, sectionFonts, onSectionFontChange }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!data || data.trim().length < 5) {
      alert("Please enter a few words about your background before generating.");
      return;
    }
    setIsGenerating(true);
    try {
      const response = await enhanceText({ text: data, fieldType: 'summary' });
      onChange('professional_summary', response.enhancedText);
    } catch (error) {
      console.error(error);
      alert("Failed to generate AI summary.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <FormSection 
      title="Professional Summary"
      fontSize={sectionFonts?.summary}
      onFontSizeChange={(size) => onSectionFontChange && onSectionFontChange('summary', size)}
    >
      <div className="mb-2 flex justify-end">
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className="text-xs bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors disabled:opacity-50"
        >
          {isGenerating ? "⏳ Generating..." : "✨ Generate with AI"}
        </button>
      </div>
      <textarea 
        rows={6} 
        value={data || ''} 
        onChange={(e) => onChange('professional_summary', e.target.value)}
        placeholder="Write a brief professional summary... (or enter a few keywords and click Generate with AI)"
        className="w-full px-3 py-2"
      ></textarea>
    </FormSection>
  );
};

export default SummaryForm;
