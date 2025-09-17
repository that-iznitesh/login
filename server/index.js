
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import notesRoutes from './routes/notes.js';
import tenantRoutes from './routes/tenants.js';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/auth', authRoutes);
app.use('/notes', notesRoutes);
app.use('/tenants', tenantRoutes);
const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URL || process.env.MONGO_URL || 'mongodb://localhost:27017/notes_saas';
mongoose.connect(MONGO).then(()=>{
  console.log('Connected to MongoDB');
  app.listen(PORT, ()=>console.log('Server', PORT));
}).catch(err=>{console.error('Mongo connect error', err)});
