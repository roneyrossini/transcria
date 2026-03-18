import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { resolve } from 'path';

// Load .env from project root
dotenv.config({ path: resolve(__dirname, '../../.env') });

import authRouter from './routes/auth';
import transcribeRouter from './routes/transcribe';

const app = express();
const PORT = process.env.PORT || 3001;

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim())
  : ['http://localhost:5173', 'http://127.0.0.1:5173'];

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Transcria API' });
});

app.use('/api/auth', authRouter);
app.use('/api/transcribe', transcribeRouter);

app.listen(PORT, () => {
  console.log(`🚀 Transcria API rodando em http://localhost:${PORT}`);
  console.log(`   GROQ_API_KEY: ${process.env.GROQ_API_KEY ? '✅ configurada' : '❌ não configurada'}`);
});
