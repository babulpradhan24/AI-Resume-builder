import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchResumeById } from '../api/index.js';
import { dummyResumeData } from '../assets/assets.js';
import ResumePreview from '../components/preview/ResumePreview';
import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { DownloadIcon, HomeIcon } from 'lucide-react';

const Preview = () => {
  const { resumeId } = useParams();
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchResumeById(resumeId);
        setResumeData(data);
      } catch (error) {
        console.error("Error loading resume preview, using dummy", error);
        const fallback = dummyResumeData[0];
        setResumeData({ ...fallback, _id: resumeId });
      } finally {
        setLoading(false);
      }
    };
    if (resumeId) loadData();
  }, [resumeId]);

  const handleDownloadPDF = () => {
    if (downloading) return;
    setDownloading(true);

    setTimeout(async () => {
      try {
        const element = document.getElementById('cv-preview-container');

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

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-900 gap-4">
      <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      <p className="text-slate-500">Loading preview...</p>
    </div>
  );

  if (!resumeData) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-900 gap-4">
      <p className="text-red-500 text-lg font-medium">CV not found.</p>
      <Link to="/" className="text-indigo-600 hover:underline">Go home</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-200 dark:bg-slate-800 flex flex-col items-center">
      <div className="w-full bg-white dark:bg-slate-900 shadow-sm p-4 flex justify-between items-center mb-8 sticky top-0 z-10 print:hidden">
        <Link to="/app" className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 font-medium transition-colors">
          <HomeIcon className="size-5" /> Dashboard
        </Link>
        <button 
          onClick={handleDownloadPDF}
          disabled={downloading}
          className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors disabled:bg-emerald-400"
        >
          {downloading ? (
            <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Generating PDF...</>
          ) : (
            <><DownloadIcon className="size-5" /> Download PDF</>
          )}
        </button>
      </div>
      <div className="pb-12 px-4 w-full flex justify-center transform origin-top sm:scale-100 scale-75">
        <div className="shadow-2xl">
          <ResumePreview resumeData={resumeData} />
        </div>
      </div>
    </div>
  );
}

export default Preview;