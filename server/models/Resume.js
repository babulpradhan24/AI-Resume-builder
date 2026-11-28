import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema({
    userId: { type: String, required: false, default: 'anonymous' },
    title: { type: String, required: true, default: 'Untitled Resume' },
    public: { type: Boolean, default: true },
    personal_info: {
        full_name: { type: String, default: '' },
        email: { type: String, default: '' },
        phone: { type: String, default: '' },
        location: { type: String, default: '' },
        linkedin: { type: String, default: '' },
        website: { type: String, default: '' },
        profession: { type: String, default: '' },
        image: { type: String, default: '' }
    },
    professional_summary: { type: String, default: '' },
    skills: [{ type: String }],
    experience: [{
        company: { type: String, default: '' },
        position: { type: String, default: '' },
        start_date: { type: String, default: '' },
        end_date: { type: String, default: '' },
        description: { type: String, default: '' },
        is_current: { type: Boolean, default: false }
    }],
    education: [{
        institution: { type: String, default: '' },
        degree: { type: String, default: '' },
        field: { type: String, default: '' },
        graduation_date: { type: String, default: '' },
        gpa: { type: String, default: '' }
    }],
    project: [{
        name: { type: String, default: '' },
        type: { type: String, default: '' },
        description: { type: String, default: '' }
    }],
    template: { type: String, default: 'minimal-image' },
    accent_color: { type: String, default: '#14B8A6' },
    custom_headings: { type: Object, default: {} },
    awards: { type: String, default: '' },
    coursework: { type: String, default: '' },
    extracurricular: { type: String, default: '' },
    iitkgp_skills: { type: String, default: '' },
    font_family: { type: String, default: '"Times New Roman", Times, serif' },
    font_size: { type: Number, default: 11.5 },
    image_size: { type: Number, default: 85 },
    section_fonts: { type: Object, default: {} },
    por: [{
        position: { type: String, default: '' },
        organization: { type: String, default: '' },
        date: { type: String, default: '' },
        description: { type: String, default: '' }
    }],
    custom_sections: [{
        id: { type: String, default: () => Math.random().toString(36).substr(2, 9) },
        title: { type: String, default: 'CUSTOM SECTION' },
        content: { type: String, default: '' }
    }]
}, {
    timestamps: true
});

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;
