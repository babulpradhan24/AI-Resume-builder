import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchResumeById, updateResume } from '../api/index.js';
import { dummyResumeData } from '../assets/assets.js';
import PersonalInfoForm from '../components/builder/PersonalInfoForm';
import SummaryForm from '../components/builder/SummaryForm';
import ExperienceForm from '../components/builder/ExperienceForm';
import EducationForm from '../components/builder/EducationForm';
import SkillsProjectsForm from '../components/builder/SkillsProjectsForm';
import IITKGPExtraForms from '../components/builder/IITKGPExtraForms';
import CustomSectionsForm from '../components/builder/CustomSectionsForm';
import DesignSettings from '../components/builder/DesignSettings';
import IITKGPPlacementPreview from '../components/preview/IITKGPPlacementPreview';
import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { SaveIcon, BrainIcon, ArrowLeftIcon, CheckCircleIcon, DownloadIcon } from 'lucide-react';

const IITKGPPlacementBuilder = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchResumeById(resumeId);
        // Ensure custom_headings exists
        if (!data.custom_headings) {
          data.custom_headings = {};
        }
        setResumeData(data);
      } catch (error) {
        console.error("Error loading resume from server, using dummy", error);
        const fallback = dummyResumeData[0];
        setResumeData({ ...fallback, _id: resumeId, title: fallback.title || 'IIT KGP Placement CV', custom_headings: {} });
      } finally {
        setLoading(false);
      }
    };
    if (resumeId) loadData();
  }, [resumeId]);

  const handleChange = (section, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: value
    }));
    setSaved(false);
  };

  const handleUpdatePhoto = (base64Url) => {
    setResumeData(prev => ({
      ...prev,
      personal_info: {
        ...prev.personal_info,
        image: base64Url
      }
    }));
    setSaved(false);
  };

  const handleSetCustomHeadings = (updater) => {
    setResumeData(prev => {
      const newHeadings = typeof updater === 'function' ? updater(prev.custom_headings) : updater;
      return {
        ...prev,
        custom_headings: newHeadings
      };
    });
    setSaved(false);
  };

  const handleSectionFontChange = (sectionKey, size) => {
    setResumeData(prev => ({
      ...prev,
      section_fonts: {
        ...(prev.section_fonts || {}),
        [sectionKey]: size
      }
    }));
    setSaved(false);
  };

  const handleDownloadPDF = () => {
    if (downloading) return;
    setDownloading(true);

    // Give React time to update UI
    setTimeout(async () => {
      try {
        const element = document.getElementById('cv-preview-container');

        // Use html-to-image which properly supports modern CSS like oklch()
        const dataUrl = await toJpeg(element, {
          quality: 1,
          pixelRatio: 2,
          backgroundColor: '#ffffff',
          style: {
            transform: 'scale(1)',
            transformOrigin: 'top left'
          }
        });

        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        });

        const imgProps = pdf.getImageProperties(dataUrl);
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        
        let pdfWidth = pageWidth;
        let pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        if (pdfHeight > pageHeight) {
          pdfHeight = pageHeight;
          pdfWidth = (imgProps.width * pdfHeight) / imgProps.height;
        }

        const xOffset = (pageWidth - pdfWidth) / 2;
        pdf.addImage(dataUrl, 'JPEG', xOffset, 0, pdfWidth, pdfHeight);

        pdf.save(`${resumeData?.personal_info?.full_name?.replace(/\s+/g, '_') || 'Resume'}_CV.pdf`);

      } catch (err) {
        console.error("PDF generation failed", err);
      } finally {
        setDownloading(false);
      }
    }, 100);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateResume(resumeId, resumeData);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        navigate('/app');
      }, 800);
    } catch (error) {
      console.error("Error saving resume", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 gap-4">
        <div className="w-8 h-8 border-4 border-indigo-200 dark:border-indigo-800 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Loading your IIT KGP Placement CV...</p>
      </div>
    );
  }

  if (!resumeData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 gap-4">
        <p className="text-red-500 text-lg font-medium">CV not found.</p>
        <button onClick={() => navigate('/app')} className="text-indigo-600 dark:text-indigo-400 hover:underline">Go back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden print:overflow-visible print:h-auto print:block">

      {/* Left Pane - Forms */}
      <div className="w-full lg:w-[45%] h-full overflow-y-auto border-r border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 pb-24 print:hidden">

        {/* Top Header */}
        <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-4 z-10 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/app')}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            >
              <ArrowLeftIcon className="size-5" />
            </button>
            <input
              type="text"
              value={resumeData.title || ''}
              onChange={(e) => handleChange('title', e.target.value)}
              className="text-xl font-bold border-none bg-transparent outline-none focus:ring-0 p-0 text-slate-800 dark:text-white"
              placeholder="CV Title"
            />
          </div>
          <div className="flex gap-2">

            <button
              onClick={() => navigate('/app/analyzer')}
              className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors text-sm"
            >
              <BrainIcon className="size-4" /> Analyze
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:bg-indigo-400 text-sm"
            >
              {saved ? (
                <><CheckCircleIcon className="size-4" /> Saved!</>
              ) : saving ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Saving...</>
              ) : (
                <><SaveIcon className="size-4" /> Save</>
              )}
            </button>
          </div>
        </div>

        <div className="p-6 max-w-2xl mx-auto">
          <div className="mb-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              <strong>Tip:</strong> Hover over the section headings in the preview (like "WORK EXPERIENCES") and click to edit them directly! Click the placeholder photo to upload your image.
            </p>
          </div>

          <DesignSettings resumeData={resumeData} onChange={handleChange} />
          <PersonalInfoForm data={resumeData.personal_info} onChange={handleChange} isIITKGP={true} />
          <SummaryForm data={resumeData.summary} onChange={handleChange} sectionFonts={resumeData.section_fonts} onSectionFontChange={handleSectionFontChange} />
          <ExperienceForm data={resumeData.experience} onChange={handleChange} sectionFonts={resumeData.section_fonts} onSectionFontChange={handleSectionFontChange} />
          <EducationForm data={resumeData.education} onChange={handleChange} sectionFonts={resumeData.section_fonts} onSectionFontChange={handleSectionFontChange} />
          <SkillsProjectsForm resumeData={resumeData} onChange={handleChange} hideSkills={true} sectionFonts={resumeData.section_fonts} onSectionFontChange={handleSectionFontChange} />
          <IITKGPExtraForms resumeData={resumeData} onChange={handleChange} sectionFonts={resumeData.section_fonts} onSectionFontChange={handleSectionFontChange} />
          <CustomSectionsForm data={resumeData.custom_sections} onChange={handleChange} sectionFonts={resumeData.section_fonts} onSectionFontChange={handleSectionFontChange} />
        </div>
      </div>

      {/* Right Pane - Preview */}
      <div className="hidden lg:flex flex-col w-[55%] h-full overflow-y-auto bg-slate-200 dark:bg-slate-800 p-8 pt-4 items-center print:w-full print:block print:p-0 print:bg-transparent print:h-auto print:overflow-visible">
        <div className="w-full max-w-[21cm] flex justify-end mb-4 print:hidden">
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="flex items-center gap-2 bg-slate-800 dark:bg-slate-700 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-slate-900 dark:hover:bg-slate-600 transition-all shadow-md hover:shadow-lg active:scale-95 disabled:bg-slate-400"
          >
            {downloading ? (
              <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Generating PDF...</>
            ) : (
              <><DownloadIcon className="size-5" /> Download PDF</>
            )}
          </button>
        </div>
        <div className="transform scale-[0.80] origin-top print:scale-100 print:transform-none w-full max-w-[21cm] flex justify-center">
          <div className="shadow-xl border border-gray-200">
            <IITKGPPlacementPreview
              resumeData={resumeData}
              customHeadings={resumeData.custom_headings}
              setCustomHeadings={handleSetCustomHeadings}
              onUpdatePhoto={handleUpdatePhoto}
            />
          </div>
        </div>
      </div>

    </div>
  );
};

export default IITKGPPlacementBuilder;
