import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import resumeRoutes from './routes/resumeRoutes.js';
import analyzerRoutes from './routes/analyzerRoutes.js';

const app = express();

// Middleware
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174', // Default Vite ports
    process.env.FRONTEND_URL // Will be added later when hosted on Vercel
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        
        // If FRONTEND_URL is not set or origin matches allowed origins, or allow all temporarily if FRONTEND_URL is missing
        if (!process.env.FRONTEND_URL || allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Connect to DB (non-blocking — app works even if DB fails)
connectDB().catch(err => {
    console.warn('⚠️  MongoDB not connected. Running with in-memory storage.');
    console.warn('   To use persistent storage, start MongoDB and update MONGO_URI in .env');
});

// Routes
app.use('/api/resumes', resumeRoutes);
app.use('/api/analyzer', analyzerRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
