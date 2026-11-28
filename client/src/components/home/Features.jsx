import { Zap, FileText, Type, BrainCircuit, Download } from 'lucide-react';
import React from 'react'
import Title from './Title';

const Features = () => {
    const [isHover, setIsHover] = React.useState(false);
  return (
    <div id='features' className='flex flex-col items-center my-10 scroll-mt-12 '> 
            <div className="flex items-center gap-2 text-sm text-indigo-600 bg-indigo-400/10 border border-indigo-200 rounded-full px-6 py-1.5">
            <Zap width={14} />

            <span>Powerful Features</span>
        </div>
        <Title title='Everything You Need' description='Our highly specialized toolkit gives you complete control over your resume, making the process faster, smarter, and incredibly precise.'/>

            <div className="flex flex-col md:flex-row items-center xl:-mt-10">
                <img className="max-w-2xl w-full xl:-ml-32" src="/features-group-image-1.png" alt="" />
                <div className="px-4 md:px-0" onMouseEnter={() => setIsHover(true)} onMouseLeave={() => setIsHover(false)}>
                    <div className="flex flex-col gap-6">
                        
                        {/* Feature 1 */}
                        <div className={"flex items-center gap-6 max-w-md group cursor-pointer"}>
                            <div className={`p-6 group-hover:bg-violet-100 dark:group-hover:bg-violet-900/30 border border-transparent group-hover:border-violet-300 dark:group-hover:border-violet-700 flex gap-4 rounded-xl transition-colors ${!isHover ? 'border-violet-300 bg-violet-100 dark:bg-violet-900/30 dark:border-violet-700' : ''}`}>
                                <div className="mt-1"><FileText className="size-6 text-violet-600 dark:text-violet-400" /></div>
                                <div className="space-y-2">
                                    <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200">Official IIT KGP Format</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xs">Strictly enforces the standard IIT Kharagpur A4 academic layout, ensuring your CV meets all official formatting constraints.</p>
                                </div>
                            </div>
                        </div>

                        {/* Feature 2 */}
                        <div className="flex items-center gap-6 max-w-md group cursor-pointer">
                            <div className="p-6 group-hover:bg-green-100 dark:group-hover:bg-green-900/30 border border-transparent group-hover:border-green-300 dark:group-hover:border-green-700 flex gap-4 rounded-xl transition-colors">
                                <div className="mt-1"><Type className="size-6 text-green-600 dark:text-green-400" /></div>
                                <div className="space-y-2">
                                    <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200">Granular Typography</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xs">Gain ultimate layout control. Independently resize the font of every single section to perfectly fit everything on one page.</p>
                                </div>
                            </div>
                        </div>

                        {/* Feature 3 */}
                        <div className="flex items-center gap-6 max-w-md group cursor-pointer">
                            <div className="p-6 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/30 border border-transparent group-hover:border-orange-300 dark:group-hover:border-orange-700 flex gap-4 rounded-xl transition-colors">
                                <div className="mt-1"><BrainCircuit className="size-6 text-orange-600 dark:text-orange-400" /></div>
                                <div className="space-y-2">
                                    <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200">AI CV Analyzer</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xs">Scan your CV against specific job descriptions to instantly discover missing keywords and dramatically boost your ATS score.</p>
                                </div>
                            </div>
                        </div>

                        {/* Feature 4 */}
                        <div className="flex items-center gap-6 max-w-md group cursor-pointer">
                            <div className="p-6 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 border border-transparent group-hover:border-blue-300 dark:group-hover:border-blue-700 flex gap-4 rounded-xl transition-colors">
                                <div className="mt-1"><Download className="size-6 text-blue-600 dark:text-blue-400" /></div>
                                <div className="space-y-2">
                                    <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200">Flawless PDF Export</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xs">Bypass clunky browser print dialogs. Download a pristine, high-definition A4 PDF instantly with one click.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
        </div>
  )
}

export default Features