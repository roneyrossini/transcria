import { Router, Response } from 'express';
import axios from 'axios';
import { createWriteStream, createReadStream, unlinkSync, existsSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import Groq from 'groq-sdk';
import { AuthRequest, authMiddleware } from '../middleware/authMiddleware';
import { pipeline } from 'stream/promises';

const router = Router();

async function getInstagramVideoUrl(reelUrl: string): Promise<string> {
  // Extract shortcode from URL
  const match = reelUrl.match(/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  if (!match) throw new Error('URL do Instagram inválida');
  const shortcode = match[1];

  // Try Instagram's embed endpoint to get video URL
  const embedUrl = `https://www.instagram.com/reel/${shortcode}/embed/`;
  const response = await axios.get(embedUrl, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
    },
    timeout: 15000,
  });

  const html: string = response.data;

  // Extract video URL from embed HTML
  const videoUrlMatch =
    html.match(/"video_url":"([^"]+)"/) ||
    html.match(/src="(https:\/\/[^"]*\.mp4[^"]*)"/) ||
    html.match(/video_url=([^&"]+)/);

  if (videoUrlMatch) {
    return videoUrlMatch[1].replace(/\\u0026/g, '&').replace(/\\/g, '');
  }

  // Fallback: try main page with different headers
  const mainResponse = await axios.get(`https://www.instagram.com/reel/${shortcode}/`, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'pt-BR,pt;q=0.9',
    },
    timeout: 15000,
  });

  const mainHtml: string = mainResponse.data;
  const jsonMatch = mainHtml.match(/"video_url":"([^"]+)"/);
  if (jsonMatch) {
    return jsonMatch[1].replace(/\\u0026/g, '&').replace(/\\/g, '');
  }

  throw new Error(
    'Não foi possível extrair o vídeo do Instagram. Verifique se o Reel é público.'
  );
}

async function downloadVideo(videoUrl: string, destPath: string): Promise<void> {
  const response = await axios.get(videoUrl, {
    responseType: 'stream',
    timeout: 60000,
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    },
  });
  await pipeline(response.data, createWriteStream(destPath));
}

router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  const { url } = req.body as { url: string };

  if (!url) {
    res.status(400).json({ error: 'URL é obrigatória' });
    return;
  }

  if (!url.includes('instagram.com')) {
    res.status(400).json({ error: 'Por favor, insira uma URL válida do Instagram' });
    return;
  }

  const groqApiKey = process.env.GROQ_API_KEY;
  if (!groqApiKey) {
    res.status(503).json({ error: 'GROQ_API_KEY não configurada. Adicione ao arquivo .env' });
    return;
  }

  const tmpFile = join(tmpdir(), `transcria-${Date.now()}.mp4`);

  try {
    // Step 1: Get video URL from Instagram
    const videoUrl = await getInstagramVideoUrl(url);

    // Step 2: Download video to temp file
    await downloadVideo(videoUrl, tmpFile);

    // Step 3: Transcribe with Groq Whisper
    const groq = new Groq({ apiKey: groqApiKey });
    const transcription = await groq.audio.transcriptions.create({
      file: createReadStream(tmpFile),
      model: 'whisper-large-v3-turbo',
      response_format: 'verbose_json',
      language: 'pt',
    });

    // Step 4: Format response
    const segments = (transcription as any).segments || [];
    const transcript = segments.map((seg: any) => ({
      time: formatTime(seg.start),
      text: seg.text.trim(),
    }));

    const fullText = transcription.text || '';
    const duration = segments.length > 0 ? segments[segments.length - 1].end : 0;
    const wordCount = fullText.split(/\s+/).filter(Boolean).length;

    res.json({
      transcript,
      fullText,
      duration: formatTime(duration),
      wordCount,
    });
  } catch (err: any) {
    console.error('Transcription error:', err?.message || err);
    const message =
      err?.message?.includes('Instagram')
        ? err.message
        : 'Erro ao processar o vídeo. Verifique se o Reel é público e tente novamente.';
    res.status(500).json({ error: message });
  } finally {
    if (existsSync(tmpFile)) {
      try { unlinkSync(tmpFile); } catch {}
    }
  }
});

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default router;
