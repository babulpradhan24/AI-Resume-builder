import express from 'express';
import mongoose from 'mongoose';
import Resume from '../models/Resume.js';
import { v4 as uuidv4 } from 'uuid';
import Groq from 'groq-sdk';

const router = express.Router();
// We will initialize Groq per-request to avoid startup crash if API key is missing.
let inMemoryResumes = [];
let useInMemory = false;

const isDbConnected = () => {
    return mongoose.connection.readyState === 1;
};

// Get all resumes
router.get('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'anonymous';
        if (isDbConnected()) {
            const resumes = await Resume.find({ userId }).sort({ updatedAt: -1 });
            return res.json(resumes);
        }
        // In-memory fallback
        const userResumes = inMemoryResumes.filter(r => r.userId === userId);
        return res.json(userResumes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single resume
router.get('/:id', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'anonymous';
        if (isDbConnected()) {
            const resume = await Resume.findById(req.params.id);
            if (!resume) return res.status(404).json({ message: 'Resume not found' });
            if (resume.userId !== userId && !resume.public) {
                return res.status(403).json({ message: 'Unauthorized access to this resume' });
            }
            return res.json(resume);
        }
        // In-memory fallback
        const resume = inMemoryResumes.find(r => r._id === req.params.id);
        if (!resume) return res.status(404).json({ message: 'Resume not found' });
        if (resume.userId !== userId && !resume.public) {
            return res.status(403).json({ message: 'Unauthorized access to this resume' });
        }
        return res.json(resume);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create resume
router.post('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'anonymous';
        if (isDbConnected()) {
            const newResume = new Resume({ ...req.body, userId });
            const savedResume = await newResume.save();
            return res.status(201).json(savedResume);
        }
        // In-memory fallback
        const now = new Date().toISOString();
        const newResume = {
            _id: uuidv4(),
            title: req.body.title || 'Untitled Resume',
            userId: userId,
            public: true,
            personal_info: {
                full_name: '',
                email: '',
                phone: '',
                location: '',
                linkedin: '',
                website: '',
                profession: '',
                image: ''
            },
            professional_summary: '',
            skills: [],
            experience: [],
            education: [],
            project: [],
            template: 'minimal-image',
            accent_color: '#14B8A6',
            createdAt: now,
            updatedAt: now,
            ...req.body
        };
        inMemoryResumes.push(newResume);
        return res.status(201).json(newResume);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update resume
router.put('/:id', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'anonymous';
        if (isDbConnected()) {
            const existingResume = await Resume.findById(req.params.id);
            if (!existingResume) return res.status(404).json({ message: 'Resume not found' });
            if (existingResume.userId !== userId) {
                return res.status(403).json({ message: 'Unauthorized to update this resume' });
            }

            const updatedResume = await Resume.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );
            return res.json(updatedResume);
        }
        // In-memory fallback
        const index = inMemoryResumes.findIndex(r => r._id === req.params.id);
        if (index === -1) return res.status(404).json({ message: 'Resume not found' });
        if (inMemoryResumes[index].userId !== userId) {
            return res.status(403).json({ message: 'Unauthorized to update this resume' });
        }
        inMemoryResumes[index] = { ...inMemoryResumes[index], ...req.body, updatedAt: new Date().toISOString() };
        return res.json(inMemoryResumes[index]);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete resume
router.delete('/:id', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'anonymous';
        if (isDbConnected()) {
            const existingResume = await Resume.findById(req.params.id);
            if (!existingResume) return res.status(404).json({ message: 'Resume not found' });
            if (existingResume.userId !== userId) {
                return res.status(403).json({ message: 'Unauthorized to delete this resume' });
            }

            await Resume.findByIdAndDelete(req.params.id);
            return res.json({ message: 'Resume deleted' });
        }
        // In-memory fallback
        const index = inMemoryResumes.findIndex(r => r._id === req.params.id);
        if (index === -1) return res.status(404).json({ message: 'Resume not found' });
        if (inMemoryResumes[index].userId !== userId) {
            return res.status(403).json({ message: 'Unauthorized to delete this resume' });
        }
        inMemoryResumes.splice(index, 1);
        return res.json({ message: 'Resume deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Enhance text with AI
router.post('/enhance', async (req, res) => {
    try {
        const { text, fieldType } = req.body;
        if (!text) return res.status(400).json({ message: 'Text is required for enhancement.' });

        let systemPrompt = "You are an expert resume writer. Enhance the following text to make it more professional, ATS-friendly, and impactful. Use strong action verbs and quantify achievements where possible. Return ONLY the enhanced text. Do not include any introductory or concluding remarks, quotes, or formatting like markdown unless it's basic text.";

        if (fieldType === 'summary') {
            systemPrompt = "You are an expert resume writer. Enhance the following professional summary. Make it concise (2-3 sentences), impactful, and tailored for a software engineering or data science role. Return ONLY the enhanced text without any surrounding quotes.";
        } else if (fieldType === 'experience') {
            systemPrompt = "You are an expert resume writer. Enhance the following experience or responsibility description. Rewrite it into strong, bulleted points starting with '-' and using action verbs. Focus on impact and ATS optimization. Return ONLY the enhanced text without any surrounding quotes or intro.";
        } else if (fieldType === 'skills') {
            systemPrompt = "You are an expert resume writer for IIT students. Enhance and organize the following skills into well-structured bullet point categories using the format '- **Category:** skill1 | skill2 | skill3'. Make it ATS-friendly and comprehensive. Return ONLY the formatted text.";
        } else if (fieldType === 'awards') {
            systemPrompt = "You are an expert resume writer. Enhance the following awards and achievements list. Make each bullet point more impactful, specific, and professional. Use the format '- Achievement detail'. Use **bold** markers around key achievements. Return ONLY the enhanced bullet list.";
        } else if (fieldType === 'coursework') {
            systemPrompt = "You are an expert resume writer. Organize and enhance the following coursework information into well-structured bullet point categories using '- **Category:** Course1, Course2' format. Return ONLY the formatted text.";
        } else if (fieldType === 'extracurricular') {
            systemPrompt = "You are an expert resume writer for IIT students. Enhance the following extracurricular activities list. Make each bullet point more specific and impactful using action verbs. Use '- Activity detail' format with **bold** around key achievements. Return ONLY the enhanced bullet list.";
        }

        const apiKey = process.env.GROQ_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ message: 'AI API Key is missing. Please configure GROQ_API_KEY in the server/.env file.' });
        }
        const groq = new Groq({ apiKey });

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: text }
            ],
            model: "llama-3.1-8b-instant",
            temperature: 0.7,
        });

        const enhancedText = chatCompletion.choices[0]?.message?.content?.trim() || text;
        res.json({ enhancedText });
    } catch (error) {
        console.error("Enhance error:", error);
        res.status(500).json({ message: 'Failed to enhance text with AI.' });
    }
});

export default router;
