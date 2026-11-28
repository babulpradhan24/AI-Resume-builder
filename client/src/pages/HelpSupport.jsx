import React from 'react';
import { HelpCircle, Mail, Code2, BookOpen, MessageCircle, ExternalLink } from 'lucide-react';

const helpItems = [
  {
    icon: BookOpen,
    title: 'Getting Started',
    desc: 'Create your first CV by clicking "Create My CV Now" on the Dashboard, choose a template, and fill in your details.',
  },
  {
    icon: MessageCircle,
    title: 'Using the AI Analyzer',
    desc: 'Go to the Analyzer page, select "My CVs" or upload a PDF, then click Analyze. The AI will score your CV and give actionable feedback.',
  },
  {
    icon: Code2,
    title: 'IIT KGP Special Templates',
    desc: 'Use "IIT KGP Internship CV" or "IIT KGP Placement CV" from the Dashboard for college-specific optimized formats.',
  },
  {
    icon: Mail,
    title: 'Saving Your CV',
    desc: 'Use the Save button in the builder to persist your CV. It will appear in "My CVs" and the Dashboard.',
  },
];

const HelpSupport = () => {
  return (
    <div className="p-8 max-w-3xl mx-auto w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Help & Support</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Everything you need to get the most out of CVora</p>
      </div>

      {/* FAQ Cards */}
      <div className="grid grid-cols-1 gap-4 mb-8">
        {helpItems.map((item, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 shrink-0 mt-0.5">
              <item.icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Contact */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/10 border border-green-100 dark:border-green-800/30 rounded-2xl p-6 text-center">
        <HelpCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Still need help?</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Reach out and we'll get back to you within 24 hours.</p>
        <a
          href="mailto:support@cvora.app"
          className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
        >
          <Mail className="w-4 h-4" /> Contact Support <ExternalLink className="w-3.5 h-3.5 opacity-70" />
        </a>
      </div>
    </div>
  );
};

export default HelpSupport;
