import React from 'react';
import { STUDENT_TEMPLATES, NON_STUDENT_TEMPLATES } from './templates';

const ResumePreview = ({ resumeData }) => {
  if (!resumeData) return <div className="p-8 text-center text-gray-500">Loading Preview...</div>;

  const { personal_info, professional_summary, experience, education, skills, project, accent_color, template } = resumeData;

  const allTemplates = [...STUDENT_TEMPLATES, ...NON_STUDENT_TEMPLATES];
  const templateConfig = allTemplates.find(t => t.id === template) || STUDENT_TEMPLATES[1];

  const layout = templateConfig.layout || 'single';
  const headerStyle = templateConfig.headerStyle || 'left';
  const sectionDivider = templateConfig.sectionDivider || 'line';
  const accent = accent_color || templateConfig.accent || '#14B8A6';
  const fontFam = resumeData.font_family || templateConfig.fontFamily || 'sans-serif';

  // Sidebar styling from template config
  const sidebarBg = templateConfig.sidebarBg || (accent + '12');
  const sidebarDark = templateConfig.sidebarDark || false;
  const showPhoto = templateConfig.showPhoto || false;

  const sidebarText = sidebarDark ? '#ffffff' : '#1f2937';
  const sidebarSubText = sidebarDark ? 'rgba(255,255,255,0.75)' : '#4b5563';
  const sidebarHeading = sidebarDark ? '#ffffff' : accent;
  const sidebarDivider = sidebarDark ? 'rgba(255,255,255,0.25)' : (accent + '60');

  // Initials avatar
  const initials = personal_info?.full_name
    ? personal_info.full_name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'CV';

  const renderDivider = (forSidebar = false) => {
    const color = forSidebar ? sidebarDivider : accent;
    const opacity = forSidebar ? 1 : 0.5;
    if (sectionDivider === 'line') return <div className="w-full h-[1px] my-2" style={{ backgroundColor: color, opacity }}></div>;
    if (sectionDivider === 'thick') return <div className="w-full h-[3px] my-2" style={{ backgroundColor: color }}></div>;
    if (sectionDivider === 'double') return <div className="w-full h-[4px] my-2 border-t border-b" style={{ borderColor: color }}></div>;
    if (sectionDivider === 'dot') return <div className="w-full border-t-2 border-dotted my-2" style={{ borderColor: color }}></div>;
    if (sectionDivider === 'ornament') return <div className="w-full text-center text-xs tracking-[0.5em] my-1" style={{ color }}>◆ ◆ ◆</div>;
    return <div className="my-2"></div>;
  };

  // ── Sidebar content sections (aware of dark mode) ────────────────────────
  const SidebarEducation = () => education && education.length > 0 ? (
    <section className="mb-5">
      <h2 className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: sidebarHeading }}>Education</h2>
      {renderDivider(true)}
      <div className="space-y-3">
        {education.map((edu, i) => (
          <div key={i}>
            <p className="text-xs font-bold" style={{ color: sidebarText }}>{edu.degree} {edu.field && `in ${edu.field}`}</p>
            <p className="text-xs" style={{ color: sidebarSubText }}>{edu.institution}</p>
            <p className="text-xs mt-0.5" style={{ color: sidebarSubText }}>{edu.graduation_date}{edu.gpa && ` · ${edu.gpa}`}</p>
          </div>
        ))}
      </div>
    </section>
  ) : null;

  const SidebarSkills = () => skills && skills.length > 0 ? (
    <section className="mb-5">
      <h2 className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: sidebarHeading }}>Skills</h2>
      {renderDivider(true)}
      <div className="flex flex-col gap-1">
        {skills.map((skill, i) => (
          <span key={i} className="text-xs" style={{ color: sidebarSubText }}>• {skill}</span>
        ))}
      </div>
    </section>
  ) : null;

  // ── Main content sections ────────────────────────────────────────────────
  const SummarySection = () => professional_summary ? (
    <section className="mb-6">
      {layout !== 'sidebar' && <h2 className="text-lg font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>Profile</h2>}
      {layout !== 'sidebar' && renderDivider()}
      <p className="text-sm leading-relaxed text-gray-700">{professional_summary}</p>
    </section>
  ) : null;

  const ExperienceSection = () => experience && experience.length > 0 ? (
    <section className="mb-6">
      <h2 className="text-lg font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>Experience</h2>
      {renderDivider()}
      <div className="space-y-4">
        {experience.map((exp, i) => (
          <div key={i}>
            <div className="flex justify-between items-baseline">
              <h3 className="font-bold text-gray-800">{exp.position}</h3>
              <span className="text-xs text-gray-500 whitespace-nowrap ml-4">{exp.start_date} – {exp.is_current ? 'Present' : exp.end_date}</span>
            </div>
            <p className="text-sm font-medium text-gray-600 mb-1">{exp.company}</p>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  ) : null;

  const ProjectsSection = () => project && project.length > 0 ? (
    <section className="mb-6">
      <h2 className="text-lg font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>Projects</h2>
      {renderDivider()}
      <div className="space-y-3">
        {project.map((proj, i) => (
          <div key={i}>
            <div className="flex justify-between items-baseline mb-0.5">
              <h3 className="font-bold text-gray-800">{proj.name}</h3>
              <span className="text-xs text-gray-500 ml-4">{proj.type}</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{proj.description}</p>
          </div>
        ))}
      </div>
    </section>
  ) : null;

  const EducationSection = () => education && education.length > 0 ? (
    <section className="mb-6">
      <h2 className="text-lg font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>Education</h2>
      {renderDivider()}
      <div className="space-y-3">
        {education.map((edu, i) => (
          <div key={i}>
            <h3 className="font-bold text-gray-800 text-sm">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
            <p className="text-sm text-gray-600">{edu.institution}</p>
            <div className="flex justify-between text-xs text-gray-500 mt-0.5">
              <span>{edu.graduation_date}</span>
              {edu.gpa && <span>GPA: {edu.gpa}</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  ) : null;

  const SkillsSection = () => skills && skills.length > 0 ? (
    <section className="mb-6">
      <h2 className="text-lg font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>Skills</h2>
      {renderDivider()}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <span key={i} className="px-2 py-1 text-xs font-medium rounded bg-gray-100 text-gray-700 border border-gray-200">{skill}</span>
        ))}
      </div>
    </section>
  ) : null;

  const CustomSections = () => resumeData.custom_sections && resumeData.custom_sections.length > 0 ? (
    <>
      {resumeData.custom_sections.map((section, i) => section.title && section.content && (
        <section key={section.id || i} className="mb-6">
          <h2 className="text-lg font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>{section.title}</h2>
          {renderDivider()}
          <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</div>
        </section>
      ))}
    </>
  ) : null;

  // ── Header (non-sidebar layouts) ─────────────────────────────────────────
  const renderHeader = () => {
    if (headerStyle === 'sidebar') return null;

    const isCenter = headerStyle === 'center';
    const isBold = headerStyle === 'bold';
    const isGradient = headerStyle === 'gradient';
    const isLeft = !isCenter && !isBold && !isGradient;

    let wrapCls = 'mb-6 pb-4 ';
    let wrapStyle = {};
    if (isCenter) { wrapCls += 'text-center border-b-2 '; wrapStyle.borderColor = accent; }
    else if (isBold) { wrapCls += 'p-6 text-center '; wrapStyle.backgroundColor = accent + '12'; }
    else if (isGradient) { wrapCls += 'p-8 text-center '; wrapStyle.background = `linear-gradient(135deg, ${accent}, ${accent}90)`; }
    else { wrapCls += 'border-b-2 '; wrapStyle.borderColor = accent; }

    const titleColor = isGradient ? '#fff' : accent;
    const subColor = isGradient ? 'rgba(255,255,255,0.9)' : '#4b5563';
    const contactColor = isGradient ? 'rgba(255,255,255,0.8)' : '#6b7280';
    const justify = (isCenter || isBold || isGradient) ? 'justify-center' : '';

    return (
      <header className={wrapCls} style={wrapStyle}>
        <h1 className="text-4xl font-bold uppercase tracking-wider mb-1" style={{ color: titleColor }}>
          {personal_info?.full_name || 'Your Name'}
        </h1>
        <p className="text-lg font-medium mb-3" style={{ color: subColor }}>{personal_info?.profession || 'Profession'}</p>
        <div className={`flex flex-wrap gap-x-4 gap-y-1 text-sm ${justify}`} style={{ color: contactColor }}>
          {personal_info?.email && <span>{personal_info.email}</span>}
          {personal_info?.phone && <span>• {personal_info.phone}</span>}
          {personal_info?.location && <span>• {personal_info.location}</span>}
          {personal_info?.linkedin && <span>• {personal_info.linkedin}</span>}
          {personal_info?.website && <span>• {personal_info.website}</span>}
        </div>
      </header>
    );
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div id="cv-preview-container" className="bg-white mx-auto shadow-xl flex flex-col text-gray-800 shrink-0 print:shadow-none"
      style={{ width: '21cm', minHeight: '29.7cm', fontFamily: fontFam, boxSizing: 'border-box' }}>

      {layout === 'sidebar' ? (
        <div className="flex w-full min-h-[29.7cm] flex-1">
          {/* ── Sidebar ── */}
          <div className="w-[32%] p-7 flex flex-col shrink-0"
            style={{ backgroundColor: sidebarBg, borderRight: sidebarDark ? 'none' : `3px solid ${accent}25` }}>

            {/* Photo / Avatar */}
            {showPhoto && (
              <div className="flex justify-center mb-4">
                {(() => {
                  const imgShape = personal_info?.image_shape || 'circle';
                  const imgSizeId = personal_info?.image_size || 'md';
                  const sizeMap = { sm: 72, md: 96, lg: 120, xl: 148 };
                  const imgPx = sizeMap[imgSizeId] || 96;
                  const radius = imgShape === 'circle' ? '50%' : imgShape === 'rounded' ? '16px' : '4px';

                  if (personal_info?.image) {
                    return (
                      <img src={personal_info.image} alt="Profile"
                        className="object-cover"
                        style={{
                          width: imgPx, height: imgPx, borderRadius: radius,
                          border: `3px solid ${sidebarDark ? 'rgba(255,255,255,0.3)' : accent + '60'}`
                        }} />
                    );
                  }
                  return (
                    <div className="flex items-center justify-center text-2xl font-bold"
                      style={{
                        width: imgPx, height: imgPx, borderRadius: radius,
                        backgroundColor: sidebarDark ? 'rgba(255,255,255,0.15)' : accent + '25',
                        border: `3px solid ${sidebarDark ? 'rgba(255,255,255,0.3)' : accent + '50'}`,
                        color: sidebarDark ? '#fff' : accent
                      }}>
                      {initials}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Name & Profession */}
            <h1 className="text-2xl font-bold uppercase tracking-wide leading-tight mb-1" style={{ color: sidebarText }}>
              {personal_info?.full_name || 'Your Name'}
            </h1>
            <p className="text-sm font-semibold mb-5" style={{ color: sidebarDark ? 'rgba(255,255,255,0.75)' : accent }}>
              {personal_info?.profession || 'Profession'}
            </p>

            {/* Contact */}
            <div className="flex flex-col gap-1.5 text-xs mb-6" style={{ color: sidebarSubText }}>
              {personal_info?.email && <span className="break-all">{personal_info.email}</span>}
              {personal_info?.phone && <span>{personal_info.phone}</span>}
              {personal_info?.location && <span>{personal_info.location}</span>}
              {personal_info?.linkedin && <span className="break-all">{personal_info.linkedin}</span>}
              {personal_info?.website && <span className="break-all">{personal_info.website}</span>}
            </div>

            <SidebarEducation />
            <SidebarSkills />
          </div>

          {/* ── Main Content ── */}
          <div className="flex-1 p-8">
            {professional_summary && (
              <section className="mb-6">
                <h2 className="text-base font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>Profile</h2>
                {renderDivider()}
                <p className="text-sm leading-relaxed text-gray-700">{professional_summary}</p>
              </section>
            )}
            <ExperienceSection />
            <ProjectsSection />
            <CustomSections />
          </div>
        </div>

      ) : layout === 'two-column' ? (
        <div className="p-8 sm:p-10">
          {renderHeader()}
          <SummarySection />
          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2">
              <ExperienceSection />
              <ProjectsSection />
              <CustomSections />
            </div>
            <div className="col-span-1">
              <EducationSection />
              <SkillsSection />
            </div>
          </div>
        </div>

      ) : (
        // Single Column
        <div className="p-8 sm:p-12">
          {renderHeader()}
          <SummarySection />
          <ExperienceSection />
          <EducationSection />
          <ProjectsSection />
          <SkillsSection />
          <CustomSections />
        </div>
      )}
    </div>
  );
};

export default ResumePreview;
