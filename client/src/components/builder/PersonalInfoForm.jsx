import React from 'react';
import FormSection from './FormSection';
import ProfileImageUploader from './ProfileImageUploader';

const PersonalInfoForm = ({ data, onChange, isIITKGP }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange('personal_info', { ...data, [name]: value });
  };

  return (
    <FormSection title="Personal Information">
      {/* Profile Image Upload */}
      <ProfileImageUploader data={data} onChange={onChange} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
          <input type="text" name="full_name" value={data?.full_name || ''} onChange={handleChange} className="w-full px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Profession / Course Details</label>
          <input type="text" name="profession" value={data?.profession || ''} onChange={handleChange} className="w-full px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
          <input type="email" name="email" value={data?.email || ''} onChange={handleChange} className="w-full px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{isIITKGP ? "Roll Number" : "Phone"}</label>
          <input type="text" name="phone" value={data?.phone || ''} onChange={handleChange} className="w-full px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
          <input type="text" name="location" value={data?.location || ''} onChange={handleChange} className="w-full px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">LinkedIn</label>
          <input type="text" name="linkedin" value={data?.linkedin || ''} onChange={handleChange} className="w-full px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Website</label>
          <input type="text" name="website" value={data?.website || ''} onChange={handleChange} className="w-full px-3 py-2" />
        </div>
      </div>
    </FormSection>
  );
};

export default PersonalInfoForm;
