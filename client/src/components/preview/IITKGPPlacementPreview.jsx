import React, { useState, useRef } from 'react';
import iitkgpLogo from '../../assets/iitkgp_logo.png';
import ImageCropper from './ImageCropper';

const EditableHeader = ({ defaultTitle, headingKey, headings, onHeadingChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const title = headings[headingKey] !== undefined ? headings[headingKey] : defaultTitle;

  return (
    <div 
      className="bg-gray-200 border-y-2 border-gray-400 font-bold text-center text-[13px] py-0.5 uppercase mt-3 mb-2 tracking-wide text-black relative group cursor-pointer"
      onClick={() => setIsEditing(true)}
    >
      {isEditing ? (
        <input 
          autoFocus
          className="w-full text-center bg-transparent outline-none uppercase font-bold"
          value={title}
          onChange={(e) => onHeadingChange(headingKey, e.target.value)}
          onBlur={() => setIsEditing(false)}
          onKeyDown={(e) => { if (e.key === 'Enter') setIsEditing(false) }}
        />
      ) : (
        <span>{title}</span>
      )}
      <div className="absolute right-2 top-0.5 text-[10px] text-gray-500 opacity-0 group-hover:opacity-100 italic transition-opacity pointer-events-none">
        Click to edit
      </div>
    </div>
  );
};

const IITKGPPlacementPreview = ({ resumeData, onUpdatePhoto, customHeadings, setCustomHeadings }) => {
  if (!resumeData) return <div className="p-8 text-center text-gray-500">Loading Preview...</div>;

  const { personal_info, summary, experience, education, skills, project, awards, coursework, extracurricular, por, custom_sections, iitkgp_skills } = resumeData;
  const headings = customHeadings || {};
  const imageSize = resumeData.image_size || 85;
  const fileInputRef = useRef(null);
  const [cropImageSrc, setCropImageSrc] = useState(null);

  const handleHeadingChange = (key, value) => {
    setCustomHeadings(prev => ({ ...prev, [key]: value }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCropImageSrc(reader.result);
      };
      reader.readAsDataURL(file);
      // reset input value so the same file can be selected again
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const formatBulletPoints = (text) => {
    if (!text) return null;
    const lines = text.split('\n').filter(line => line.trim());
    return lines.map((line, i) => {
      // Regex to find things wrapped in double asterisks and bold them
      const parts = line.replace(/^[-•*]\s*/, '').split(/(\*\*.*?\*\*)/g);
      
      return (
        <div key={i} className="flex gap-2 items-start mt-[2px]">
          <span className="font-bold text-[14px] leading-none mt-[-1px]">•</span>
          <span className="leading-snug text-justify">
            {parts.map((part, index) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return <span key={index} className="font-bold">{part.slice(2, -2)}</span>;
              }
              return part;
            })}
          </span>
        </div>
      );
    });
  };

  return (
    <div id="cv-preview-container" className="w-[21cm] mx-auto bg-white h-[29.7cm] overflow-hidden px-8 pt-6 pb-10 text-black" style={{ fontFamily: resumeData.font_family || '"Times New Roman", Times, serif', fontSize: `${resumeData.font_size || 11.5}px` }}>
      
      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <div className="w-[65px] shrink-0">
          <img src={iitkgpLogo} alt="IIT KGP Logo" className="w-full object-contain" />
        </div>
        
        <div className="flex-1 text-center px-4 flex flex-col items-center justify-center pt-1">
          <h1 className="text-[16px] font-bold uppercase tracking-wide text-black flex items-center justify-center gap-2">
            <span>{personal_info?.full_name || 'KUNAL VERMA'}</span> 
            <span className="text-gray-400 font-light text-lg">|</span> 
            <span className="font-bold">{personal_info?.phone || '20CH30014'}</span>
          </h1>
          <p className="text-[12px] font-bold mt-[2px] text-black">
            {personal_info?.email || 'kunalvrm555@gmail.com'} {personal_info?.location ? `| ${personal_info.location}` : ''}
          </p>
          <p className="text-[11.5px] mt-[2px] text-blue-600 flex items-center justify-center gap-1">
            {personal_info?.linkedin && <a href={personal_info.linkedin} className="underline hover:text-blue-800">LinkedIn</a>}
            {personal_info?.linkedin && personal_info?.website && <span className="text-black mx-1">|</span>}
            {personal_info?.website && <a href={personal_info.website} className="underline hover:text-blue-800">GitHub / Links</a>}
          </p>
        </div>

        <div className="shrink-0 flex justify-end relative" style={{ width: `${imageSize}px` }}>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/png, image/jpeg" 
            onChange={handlePhotoUpload} 
          />
          {personal_info?.image ? (
            <div className="relative group/photo" style={{ width: `${imageSize}px`, height: `${imageSize * 1.25}px` }}>
               <img src={personal_info.image} alt="Profile" className="object-cover w-full h-full" />
               <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/photo:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 print:hidden">
                 <button onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click() }} className="text-white text-[10px] hover:text-green-400 font-bold bg-black/50 px-2 py-1 rounded w-3/4 text-center">Change</button>
                 <button onClick={(e) => { e.stopPropagation(); setCropImageSrc(personal_info.image) }} className="text-white text-[10px] hover:text-blue-400 font-bold bg-black/50 px-2 py-1 rounded w-3/4 text-center">Crop</button>
                 <button onClick={(e) => { e.stopPropagation(); onUpdatePhoto(null) }} className="text-white text-[10px] hover:text-red-400 font-bold bg-black/50 px-2 py-1 rounded w-3/4 text-center">Remove</button>
               </div>
            </div>
          ) : (
            <div onClick={() => fileInputRef.current?.click()} className="border border-black bg-gray-50 flex flex-col items-center justify-center text-[10px] text-gray-500 cursor-pointer hover:bg-gray-100" style={{ width: `${imageSize}px`, height: `${imageSize * 1.25}px` }}>
              <span className="text-xl">+</span>
              <span>Upload Photo</span>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {summary && summary.trim() && (
        <div className="text-black text-justify mt-2 mb-2" style={{ fontSize: resumeData.section_fonts?.summary ? `${resumeData.section_fonts.summary}px` : undefined }}>
          {summary}
        </div>
      )}

      {/* Education */}
      <EditableHeader 
        defaultTitle="EDUCATION" 
        headingKey="education" 
        headings={headings} 
        onHeadingChange={handleHeadingChange} 
      />
      <table className="w-full text-left border-collapse mt-1 mb-2" style={{ fontSize: resumeData.section_fonts?.education ? `${resumeData.section_fonts.education}px` : undefined }}>
        <thead>
          <tr className="font-bold border-b border-gray-300 text-black">
            <th className="py-1 w-16">Year</th>
            <th className="py-1">Degree/Exam</th>
            <th className="py-1">Institute</th>
            <th className="py-1 text-right">CGPA/Marks</th>
          </tr>
        </thead>
        <tbody className="text-black">
          {education?.map((edu, idx) => (
            <tr key={idx} className="border-b border-gray-100 last:border-0">
              <td className="py-0.5">{edu.graduation_date ? edu.graduation_date.split('-')[0] : ''}</td>
              <td className="py-0.5 font-bold">{edu.degree} {edu.field && `(${edu.field})`}</td>
              <td className="py-0.5">{edu.institution}</td>
              <td className="py-0.5 text-right font-bold">{edu.gpa}</td>
            </tr>
          ))}
          {(!education || education.length === 0) && (
            <tr>
              <td className="py-0.5 text-gray-500 italic" colSpan="4">Sample: 2024 | B.TECH | IIT Kharagpur | 9.10/10</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Internships */}
      {experience && experience.length > 0 && (
        <>
          <EditableHeader 
            defaultTitle="INTERNSHIPS" 
            headingKey="experience" 
            headings={headings} 
            onHeadingChange={handleHeadingChange} 
          />
          <div className="space-y-3 mt-1 mb-2" style={{ fontSize: resumeData.section_fonts?.experience ? `${resumeData.section_fonts.experience}px` : undefined }}>
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-end mb-[2px]">
                  <div className="text-black text-[12px]">
                    <span className="font-bold">{exp.position}</span> <span className="font-bold">| {exp.company}</span>
                  </div>
                  <div className="font-bold text-[11.5px] text-black text-right shrink-0 ml-4">
                    [{exp.start_date} - {exp.is_current ? 'Present' : exp.end_date}]
                  </div>
                </div>
                <div className="ml-1 text-black">
                   {formatBulletPoints(exp.description)}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Projects */}
      {project && project.length > 0 && (
        <>
          <EditableHeader 
            defaultTitle="PROJECTS" 
            headingKey="project" 
            headings={headings} 
            onHeadingChange={handleHeadingChange} 
          />
          <div className="space-y-3 mt-1 mb-2" style={{ fontSize: resumeData.section_fonts?.project ? `${resumeData.section_fonts.project}px` : undefined }}>
            {project.map((proj, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-end mb-[2px]">
                  <div className="text-black text-[12px]">
                    <span className="font-bold">{proj.name}</span> <span className="font-bold">| {proj.type}</span>
                  </div>
                  <div className="font-bold text-[11.5px] text-black text-right shrink-0 ml-4">
                    {proj.start_date ? `[${proj.start_date} - ${proj.end_date}]` : ''}
                  </div>
                </div>
                <div className="ml-1 text-black">
                   {formatBulletPoints(proj.description)}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Skills and Expertise */}
      {(iitkgp_skills || (skills && skills.length > 0)) && (
        <>
          <EditableHeader 
            defaultTitle="SKILLS AND EXPERTISE" 
            headingKey="skills" 
            headings={headings} 
            onHeadingChange={handleHeadingChange} 
          />
          <div className="ml-1 text-black mt-1 mb-2" style={{ fontSize: (resumeData.section_fonts?.iitkgp_skills || resumeData.section_fonts?.skills) ? `${resumeData.section_fonts.iitkgp_skills || resumeData.section_fonts.skills}px` : undefined }}>
            {iitkgp_skills ? (
              formatBulletPoints(iitkgp_skills)
            ) : (
              <div className="flex gap-2 items-start">
                <span className="font-bold text-[14px] leading-none mt-[-1px]">•</span>
                <div className="leading-snug"><span className="font-bold">Technical Skills:</span> {skills.join(' | ')}</div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Custom Sections */}
      {resumeData.custom_sections && resumeData.custom_sections.length > 0 && resumeData.custom_sections.map((section, idx) => {
        if (!section.title && !section.content) return null;
        return (
          <React.Fragment key={section.id || idx}>
            <div className="border-b-[1.5px] border-black pb-[2px] mt-2 mb-1 flex justify-between items-end">
              <h2 className="text-[13px] font-bold text-black uppercase tracking-wide leading-none">{section.title}</h2>
            </div>
            <div className="ml-1 text-black mt-1 mb-2" style={{ fontSize: resumeData.section_fonts?.custom_sections ? `${resumeData.section_fonts.custom_sections}px` : undefined }}>
              {formatBulletPoints(section.content)}
            </div>
          </React.Fragment>
        );
      })}

      {/* Competition / Conference */}
      {awards && (
        <>
          <EditableHeader 
            defaultTitle="COMPETITION/CONFERENCE" 
            headingKey="awards" 
            headings={headings} 
            onHeadingChange={handleHeadingChange} 
          />
          <div className="ml-1 text-black mt-1 mb-2" style={{ fontSize: resumeData.section_fonts?.awards ? `${resumeData.section_fonts.awards}px` : undefined }}>
            {formatBulletPoints(awards)}
          </div>
        </>
      )}

      {/* Positions of Responsibility */}
      {por && por.length > 0 && (
        <>
          <EditableHeader 
            defaultTitle="POSITIONS OF RESPONSIBILITY" 
            headingKey="por" 
            headings={headings} 
            onHeadingChange={handleHeadingChange} 
          />
          <div className="space-y-3 mt-1 mb-2" style={{ fontSize: resumeData.section_fonts?.por ? `${resumeData.section_fonts.por}px` : undefined }}>
            {por.map((p, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-end mb-[2px]">
                  <div className="text-black text-[12px]">
                    <span className="font-bold">{p.position}</span> <span className="font-bold">| {p.organization}</span>
                  </div>
                  <div className="font-bold text-[11.5px] text-black text-right shrink-0 ml-4">
                    [{p.date}]
                  </div>
                </div>
                <div className="ml-1 text-black">
                   {formatBulletPoints(p.description)}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Coursework Information */}
      {coursework && (
        <>
          <EditableHeader 
            defaultTitle="COURSEWORK INFORMATION" 
            headingKey="coursework" 
            headings={headings} 
            onHeadingChange={handleHeadingChange} 
          />
          <div className="ml-1 text-black mt-1 mb-2" style={{ fontSize: resumeData.section_fonts?.coursework ? `${resumeData.section_fonts.coursework}px` : undefined }}>
            {formatBulletPoints(coursework)}
          </div>
        </>
      )}

      {/* Extra Curricular Activities */}
      {extracurricular && (
        <>
          <EditableHeader 
            defaultTitle="EXTRA CURRICULAR ACTIVITIES" 
            headingKey="extracurricular" 
            headings={headings} 
            onHeadingChange={handleHeadingChange} 
          />
          <div className="ml-1 text-black mt-1 mb-2" style={{ fontSize: resumeData.section_fonts?.extracurricular ? `${resumeData.section_fonts.extracurricular}px` : undefined }}>
            {formatBulletPoints(extracurricular)}
          </div>
        </>
      )}

      {/* Custom Sections */}
      {custom_sections && custom_sections.length > 0 && custom_sections.map((section, idx) => (
        <React.Fragment key={section.id || idx}>
          <EditableHeader 
            defaultTitle={section.title || "CUSTOM SECTION"} 
            headingKey={`custom_${section.id}`} 
            headings={headings} 
            onHeadingChange={handleHeadingChange} 
          />
          <div className="ml-1 text-black mt-1 mb-2" style={{ fontSize: resumeData.section_fonts?.custom_sections ? `${resumeData.section_fonts.custom_sections}px` : undefined }}>
            {formatBulletPoints(section.content)}
          </div>
        </React.Fragment>
      ))}

      {/* Fallback space for structure rendering */}
      <div className="h-4"></div>

      {cropImageSrc && (
        <ImageCropper
          imageSrc={cropImageSrc}
          onCropComplete={(croppedImg) => {
            onUpdatePhoto(croppedImg);
            setCropImageSrc(null);
          }}
          onCancel={() => setCropImageSrc(null)}
        />
      )}

    </div>
  );
};

export default IITKGPPlacementPreview;
