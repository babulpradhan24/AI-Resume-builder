import React from 'react';
import Title from './Title';
import { MailIcon } from 'lucide-react';

const Contact = () => {
  return (
    <div id="contact" className="flex flex-col items-center my-20 px-4 scroll-mt-12">
      <div className="flex items-center gap-2 text-sm text-green-600 bg-green-400/10 border border-indigo-200 rounded-full px-6 py-1.5 mb-2">
        <MailIcon width={14} />
        <span>Contact Us</span>
      </div>
      
      <Title title='Get in Touch' description='Have questions, feedback, or need support? We would love to hear from you.' />

      <div className="max-w-xl w-full mx-auto mt-12">
        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
            <input type="text" id="name" className="p-3 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Your name" />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
            <input type="email" id="email" className="p-3 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="your@email.com" />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
            <textarea id="message" rows="4" className="p-3 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="How can we help you?"></textarea>
          </div>
          <button type="button" className="mt-2 bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-md transition duration-200">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
