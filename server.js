import mongoose from 'mongoose';
import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';


// Initialize dotenv to use your .env variables
dotenv.config();
 
const MONGO_URI = process.env.MONGO_URI;
 const PORT = process.env.PORT || 3001;



 const app = express();
 //Middleware
app.use(express.json());

// Routes
app.use('/api/Users',userRoutes);

// Database Connection
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));