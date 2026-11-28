import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Sparkles, PlusIcon, DownloadIcon } from 'lucide-react';
import { STUDENT_TEMPLATES, NON_STUDENT_TEMPLATES } from '../components/preview/templates';
import { createResume as apiCreateResume, updateResume as apiUpdateResume } from '../api/index.js';
import { dummyResumeData } from '../assets/assets.js';
import ResumePreview from '../components/preview/ResumePreview';
import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';

// ─── Clean demo profiles (no _id fields — safe for API & real preview) ────────
const STUDENT_DEMO = {
  personal_info: {
    full_name: 'Priya Sharma',
    email: 'priya.sharma@iit.ac.in',
    phone: '+91 98765 43210',
    location: 'Kharagpur, WB, India',
    linkedin: 'linkedin.com/in/priyasharma',
    website: 'github.com/priyasharma',
    profession: 'Computer Science Undergraduate',
    image: '',
  },
  professional_summary:
    'Motivated and detail-oriented Computer Science undergraduate at IIT Kharagpur with a strong foundation in algorithms, data structures, and full-stack web development. Passionate about leveraging technology to solve real-world problems. Actively seeking a summer internship.',
  skills: ['C++', 'Python', 'JavaScript', 'React.js', 'Node.js', 'SQL', 'Git', 'Machine Learning'],
  experience: [
    {
      company: 'University Robotics Club',
      position: 'Technical Lead',
      start_date: 'Aug 2023',
      end_date: 'Present',
      is_current: true,
      description: 'Lead a team of 10 students in designing and programming an autonomous line-following robot. Implemented PID control algorithms in C++ and managed project timelines.',
    },
    {
      company: 'Google Developer Student Clubs',
      position: 'Web Dev Core Member',
      start_date: 'Sep 2022',
      end_date: 'May 2023',
      is_current: false,
      description: "Organised web development workshops for 100+ students. Contributed to the club's official website using React and Tailwind CSS.",
    },
  ],
  education: [
    { institution: 'Indian Institute of Technology Kharagpur', degree: 'B.Tech', field: 'Computer Science and Engineering', graduation_date: 'May 2025', gpa: '8.9 / 10' },
    { institution: 'Delhi Public School', degree: 'AISSCE (Class XII)', field: 'Science (PCM)', graduation_date: 'May 2021', gpa: '95%' },
  ],
  project: [
    { name: 'Smart Attendance System', type: 'Academic Project', description: 'Facial recognition-based attendance system using Python, OpenCV, and SQLite. Reduced manual attendance time by 80%.' },
    { name: 'Personal Portfolio Website', type: 'Web Project', description: 'Fully responsive personal portfolio showcasing projects. Built with React.js, hosted on Vercel.' },
  ],
};

const PROFESSIONAL_DEMO = {
  personal_info: {
    full_name: 'Jordan Lee',
    email: 'jordan.lee@example.com',
    phone: '+1 (415) 987-6543',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/jordanlee',
    website: 'jordanlee.dev',
    profession: 'Senior Frontend Engineer',
    image: '',
  },
  professional_summary:
    'Creative and detail-oriented Frontend Engineer with 5+ years of experience crafting responsive, user-centric web applications using React, Vue, and modern CSS. Improved Lighthouse scores from 62 to 96 and reduced page load time by 35%.',
  skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vue.js', 'TypeScript', 'Figma', 'Web Accessibility', 'REST APIs', 'CI/CD'],
  experience: [
    {
      company: 'TechSpark Inc.',
      position: 'Lead Frontend Engineer',
      start_date: 'Feb 2022',
      end_date: 'Present',
      is_current: true,
      description: 'Leading frontend developers building accessible, scalable UIs. Collaborated with UX teams to implement design systems and improved Lighthouse score from 62 to 96.',
    },
    {
      company: 'PixelForge Labs',
      position: 'Frontend Developer',
      start_date: 'Sep 2018',
      end_date: 'Jan 2022',
      is_current: false,
      description: 'Developed reusable UI components with React and Vue.js. Integrated REST APIs and reduced page load time by 35% through lazy loading and code splitting.',
    },
  ],
  education: [
    { institution: 'University of Digital Arts', degree: 'B.Sc.', field: 'Computer Science', graduation_date: 'Jun 2018', gpa: '3.8 / 4.0' },
    { institution: 'Lincoln High School', degree: 'High School Diploma', field: 'Science', graduation_date: 'May 2014', gpa: '' },
  ],
  project: [
    { name: 'FitTrack – Fitness Dashboard', type: 'Web Application', description: 'Analytics dashboard for logging workouts and visualising performance via interactive charts. Built with React + D3.js.' },
    { name: 'ShopEase – E-commerce UI Kit', type: 'Frontend UI Kit', description: 'Modular e-commerce template with product listing, cart, and responsive navigation components.' },
  ],
};

// Real scaled-down CV preview for each template card
const TemplateMiniPreview = ({ template, viewMode }) => {
  const { accent, layout, headerStyle, sectionDivider } = template;

  const renderDivider = () => {
    if (sectionDivider === 'line') return <div className="w-full h-[1px] my-1" style={{ backgroundColor: accent + '40' }}></div>;
    if (sectionDivider === 'thick') return <div className="w-full h-[2px] my-1" style={{ backgroundColor: accent }}></div>;
    if (sectionDivider === 'double') return <><div className="w-full h-[1px] my-[2px]" style={{ backgroundColor: accent + '60' }}></div><div className="w-full h-[1px]" style={{ backgroundColor: accent + '60' }}></div></>;
    if (sectionDivider === 'dot') return <div className="flex gap-[2px] my-1 justify-center">{[...Array(5)].map((_,i)=><div key={i} className="w-[2px] h-[2px] rounded-full" style={{backgroundColor: accent}}></div>)}</div>;
    if (sectionDivider === 'ornament') return <div className="text-center text-[4px] my-1" style={{ color: accent }}>◆ ◆ ◆</div>;
    return <div className="my-1"></div>;
  };

  if (template.id === 'blank') {
    return (
      <div className="w-full h-full p-4 flex flex-col items-center justify-center rounded-sm bg-slate-50 border-2 border-dashed border-slate-200">
        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center mb-1">
          <PlusIcon className="w-3 h-3 text-slate-400" />
        </div>
        <div className="text-slate-400 text-[8px] font-bold uppercase tracking-wider text-center">Blank A4</div>
      </div>
    );
  }

  const demoData = {
    ...(viewMode === 'student' ? STUDENT_DEMO : PROFESSIONAL_DEMO),
    template: template.id,
    accent_color: template.accent,
    font_family: template.fontFamily,
  };

  // Scale factor: card ~180px wide vs A4 21cm (~794px) ≈ 0.22
  const SCALE = 0.215;

  return (
    <div className="w-full h-full overflow-hidden rounded-sm bg-white relative">
      <div
        style={{
          transform: `scale(${SCALE})`,
          transformOrigin: 'top left',
          width: `${100 / SCALE}%`,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <ResumePreview resumeData={demoData} />
      </div>
    </div>
  );
};

const CATEGORIES = ['All', 'Professional', 'Modern', 'Minimal', 'Creative', 'Academic'];

const TemplateSelector = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { resumeId, title, isStudent: initialIsStudent } = location.state || {};
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);
  const [showTitleModal, setShowTitleModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [viewMode, setViewMode] = useState(initialIsStudent === false ? 'professional' : 'student');
  const [errorMsg, setErrorMsg] = useState('');

  const activeTemplates = viewMode === 'student' ? STUDENT_TEMPLATES : NON_STUDENT_TEMPLATES;

  const filteredTemplates = activeCategory === 'All'
    ? activeTemplates
    : activeTemplates.filter(t => t.category === activeCategory);

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
  };

  const executeCreateResume = async (finalTitle) => {
    setIsCreating(true);
    const demo = viewMode === 'student' ? STUDENT_DEMO : PROFESSIONAL_DEMO;
    try {
      const payload = {
        ...demo,
        title: finalTitle || selectedTemplate.name + ' CV',
        template: selectedTemplate.id,
        accent_color: selectedTemplate.accent,
        font_family: selectedTemplate.fontFamily,
      };
      const newResume = await apiCreateResume(payload);
      navigate(`/app/builder/${newResume._id}`, { state: { template: selectedTemplate } });
    } catch (error) {
      console.error('Failed to create template resume', error);
      setIsCreating(false);
      setErrorMsg('Failed to create resume. Please try again.');
    }
  };

  const handleContinue = async () => {
    if (!selectedTemplate) return;
    setErrorMsg('');
    
    if (resumeId) {
      // Updating an existing resume's template — only send styling fields,
      // never merge dummy profile data (causes MongoDB validation errors)
      setIsCreating(true);
      try {
        const updateData = {
          template: selectedTemplate.id,
          accent_color: selectedTemplate.accent,
          font_family: selectedTemplate.fontFamily,
        };
        
        await apiUpdateResume(resumeId, updateData);
        navigate(`/app/builder/${resumeId}`, {
          state: { template: selectedTemplate }
        });
      } catch (error) {
        console.error("Failed to update template", error);
        setErrorMsg('Failed to apply template. Please try again.');
        setIsCreating(false);
      }
    } else {
      // No resumeId — need to create a brand new resume
      if (title) {
        // Title provided from Dashboard flow
        executeCreateResume(title);
      } else {
        // Came from sidebar / direct navigation — ask for a title
        setShowTitleModal(true);
      }
    }
  };

  const handleDownloadPDF = () => {
    if (downloading || !selectedTemplate) return;
    setDownloading(true);

    setTimeout(async () => {
      try {
        const element = document.getElementById('hidden-cv-preview-container');
        if (!element) throw new Error("Hidden container not found");

        // Using statically imported toJpeg and jsPDF

        const dataUrl = await toJpeg(element, {
          quality: 1,
          pixelRatio: 2,
          backgroundColor: '#ffffff',
          style: { transform: 'scale(1)', transformOrigin: 'top left' }
        });

        const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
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

        pdf.save(`${selectedTemplate.name}_Template.pdf`);
      } catch (err) {
        console.error("PDF generation failed", err);
      } finally {
        setDownloading(false);
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex flex-col relative">
      {/* Hidden full-size preview for PDF generation */}
      {selectedTemplate && (
        <div style={{ position: 'absolute', top: '-9999px', left: '-9999px', zIndex: -1 }}>
          <div id="hidden-cv-preview-container">
            <ResumePreview resumeData={{
              ...dummyResumeData[viewMode === 'student' ? 3 : 1],
              template: selectedTemplate.id,
              accent_color: selectedTemplate.accent,
              font_family: selectedTemplate.fontFamily
            }} />
          </div>
        </div>
      )}

      {/* Title Modal */}
      {showTitleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md shadow-xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Name Your CV</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Enter a title for your new resume using the {selectedTemplate?.name} template.</p>
            <input 
              type="text" 
              value={newTitle} 
              onChange={e => setNewTitle(e.target.value)}
              placeholder="e.g. Software Engineer Role"
              className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg outline-none focus:border-green-500 mb-6"
              autoFocus
            />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowTitleModal(false)} className="px-4 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-700">Cancel</button>
              <button 
                onClick={() => { setShowTitleModal(false); executeCreateResume(newTitle); }}
                disabled={!newTitle.trim() || isCreating}
                className="px-4 py-2 rounded-lg font-medium bg-green-500 text-white hover:bg-green-600 disabled:opacity-50"
              >
                {isCreating ? 'Creating...' : 'Create CV'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/app')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-500 dark:text-gray-400"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Choose a Template</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Select a template for "<span className="font-medium text-gray-700 dark:text-gray-300">{title || 'Untitled CV'}</span>"
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleDownloadPDF}
              disabled={!selectedTemplate || downloading}
              className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
            >
              {downloading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> PDF...</>
              ) : (
                <><DownloadIcon className="w-4 h-4" /> Download PDF</>
              )}
            </button>
            <button
              onClick={handleContinue}
              disabled={!selectedTemplate || isCreating}
              className="flex items-center gap-2 px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-green-500 active:scale-95 shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              Use This Template
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto w-full px-6 pt-6 flex flex-col gap-6">
        <div className="flex gap-2 p-1.5 bg-gray-200 dark:bg-slate-800 rounded-xl w-fit">
          <button
            onClick={() => { setViewMode('professional'); setActiveCategory('All'); setSelectedTemplate(null); }}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'professional'
                ? 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Professional
          </button>
          <button
            onClick={() => { setViewMode('student'); setActiveCategory('All'); setSelectedTemplate(null); }}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'student'
                ? 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Student
          </button>
        </div>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-green-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-slate-700 hover:border-green-300 dark:hover:border-green-700 hover:text-green-600 dark:hover:text-green-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="max-w-7xl mx-auto w-full px-6 py-8 flex-1">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredTemplates.map((template) => {
            const isSelected = selectedTemplate?.id === template.id;
            const isHovered = hoveredId === template.id;

            return (
              <div
                key={template.id}
                onClick={() => handleSelectTemplate(template)}
                onMouseEnter={() => setHoveredId(template.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
                  isSelected
                    ? 'ring-2 ring-green-500 ring-offset-2 dark:ring-offset-slate-900 shadow-lg shadow-green-500/10 scale-[1.02]'
                    : 'border border-gray-200 dark:border-slate-700 hover:shadow-lg hover:scale-[1.02] hover:border-green-300 dark:hover:border-green-800'
                }`}
              >
                {/* Mini Preview */}
                <div className="relative bg-white aspect-[3/4] flex items-stretch overflow-hidden">
                  <TemplateMiniPreview template={template} viewMode={viewMode} isSelected={isSelected} />

                  {/* Selected overlay */}
                  {isSelected && (
                    <div className="absolute inset-0 bg-green-500/10 flex items-center justify-center">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  )}

                  {/* Hover overlay */}
                  {isHovered && !isSelected && (
                    <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
                      <span className="text-xs font-semibold bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-full shadow-md border border-gray-200 dark:border-slate-700">
                        Select
                      </span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3 bg-white dark:bg-slate-800 border-t border-gray-100 dark:border-slate-700">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: template.accent }}></div>
                    <h3 className={`text-sm font-bold truncate ${isSelected ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                      {template.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-tight line-clamp-2">
                    {template.description}
                  </p>
                  <span className="inline-block mt-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-gray-400">
                    {template.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom fixed bar when template selected */}
      {selectedTemplate && (
        <div className="sticky bottom-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-gray-200 dark:border-slate-800 py-4 px-6 z-20">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: selectedTemplate.accent }}></div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">{selectedTemplate.name}</span>
                <span className="text-gray-500 dark:text-gray-400 text-sm ml-2">— {selectedTemplate.description}</span>
              </div>
              {errorMsg && <span className="text-red-500 text-sm font-medium ml-4">{errorMsg}</span>}
            </div>
            <button
              onClick={handleContinue}
              disabled={!selectedTemplate || isCreating}
              className="flex items-center gap-2 px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all active:scale-95 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCreating ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Creating...</>
              ) : (
                <><Sparkles className="w-4 h-4" /> Continue with {selectedTemplate.name}</>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateSelector;
