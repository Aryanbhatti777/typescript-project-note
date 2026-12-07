import mongoose from 'mongoose'
import env from './env.js';

export const connectDB = async (): Promise<void | never> => {

    try {
        
        await mongoose.connect(env.MONGO_URI);
        console.log('Database connected');
        
    } catch (error) {
        console.error("Failed to connect to database", error);
        process.exit(1);
    }
}