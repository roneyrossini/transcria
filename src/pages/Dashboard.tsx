import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import {
  Zap,
  Link as LinkIcon,
  ArrowRight,
  Download,
  Loader2,
  AlertCircle,
  CheckCircle2,
  LogOut,
  Infinity,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface TranscriptSegment {
  time: string;
  text: string;
}

interface TranscriptionResult {
  transcript: TranscriptSegment[];
  fullText: string;
  duration: string;
  wordCount: number;
}

export default function Dashboard() {
  const { user, token, logout } = useAuth();
  const location = useLocation();
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<TranscriptionResult | null>(null);

  // Auto-fill URL if navigated from landing page
  useEffect(() => {
    const state = location.state as { url?: string } | null;
    if (state?.url) {
      setUrl(state.url);
    }
  }, [location.state]);

  async function handleTranscribe(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!url.includes('instagram.com')) {
      setError('Por favor, insira uma URL válida do Instagram Reels.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/transcribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro na transcrição');
      setResult(data);
      setUrl('');
    } catch (err: any) {
      setError(err.message || 'Erro ao processar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  function downloadTxt() {
    if (!result) return;
    const blob = new Blob([result.fullText], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'transcricao.txt';
    a.click();
  }

  function downloadSrt() {
    if (!result) return;
    const srtContent = result.transcript
      .map((seg, i) => {
        const [m, s] = seg.time.split(':').map(Number);
        const startMs = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:00,000`;
        const endMs = `${String(m).padStart(2, '0')}:${String(s + 5).padStart(2, '0')}:00,000`;
        return `${i + 1}\n${startMs} --> ${endMs}\n${seg.text}\n`;
      })
      .join('\n');
    const blob = new Blob([srtContent], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'transcricao.srt';
    a.click();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-1.5 rounded-lg">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800">Transcria</span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-800">{user?.name}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                Créditos:{' '}
                {user?.credits === -1 ? (
                  <span className="flex items-center gap-0.5 text-blue-600 font-semibold">
                    <Infinity className="h-3 w-3" /> Ilimitado
                  </span>
                ) : (
                  <span className="text-blue-600 font-semibold">{user?.credits}</span>
                )}
              </p>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Cole o link de um Reel do Instagram para transcrever o áudio
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleTranscribe} className="bg-white rounded-2xl border border-slate-200 p-6 mb-6 shadow-sm">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            URL do Instagram Reel
          </label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.instagram.com/reel/..."
                required
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition disabled:opacity-60 flex items-center gap-2 whitespace-nowrap"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processando...
                </>
              ) : (
                <>
                  Transcrever
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
          {loading && (
            <p className="text-sm text-slate-500 mt-3 flex items-center gap-2">
              <Loader2 className="h-3 w-3 animate-spin" />
              Baixando vídeo e transcrevendo com IA... isso pode levar alguns segundos.
            </p>
          )}
        </form>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6">
            <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span className="font-semibold text-slate-800">Transcrição concluída</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={downloadTxt}
                  className="flex items-center gap-1.5 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg transition"
                >
                  <Download className="h-3.5 w-3.5" />
                  TXT
                </button>
                <button
                  onClick={downloadSrt}
                  className="flex items-center gap-1.5 text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg transition"
                >
                  <Download className="h-3.5 w-3.5" />
                  SRT
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 divide-x divide-slate-100 border-b border-slate-100">
              <div className="px-6 py-3 text-center">
                <p className="text-xs text-slate-500">Duração</p>
                <p className="text-sm font-semibold text-slate-800">{result.duration}</p>
              </div>
              <div className="px-6 py-3 text-center">
                <p className="text-xs text-slate-500">Palavras</p>
                <p className="text-sm font-semibold text-slate-800">{result.wordCount}</p>
              </div>
              <div className="px-6 py-3 text-center">
                <p className="text-xs text-slate-500">Segmentos</p>
                <p className="text-sm font-semibold text-slate-800">{result.transcript.length}</p>
              </div>
            </div>

            {/* Transcript */}
            <div className="divide-y divide-slate-50 max-h-96 overflow-y-auto">
              {result.transcript.length > 0 ? (
                result.transcript.map((seg, i) => (
                  <div key={i} className="flex gap-4 px-6 py-3">
                    <span className="text-xs text-blue-500 font-mono pt-0.5 min-w-[45px]">
                      {seg.time}
                    </span>
                    <p className="text-sm text-slate-700">{seg.text}</p>
                  </div>
                ))
              ) : (
                <div className="px-6 py-6">
                  <p className="text-sm text-slate-600 leading-relaxed">{result.fullText}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
