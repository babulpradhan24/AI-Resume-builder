import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000, // Fail fast if no DB
        });
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.warn(`⚠️  MongoDB connection failed: ${error.message}`);
        console.warn('   Running with in-memory storage. Data will not persist.');
        // Do NOT process.exit — let the server run without DB
    }
};

export default connectDB;
