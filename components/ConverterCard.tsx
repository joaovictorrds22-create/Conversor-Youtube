
import React, { useState } from 'react';
import { Button } from './ui/Button';
import { ConversionState, VideoMetadata, DownloadOption } from '../types';
import { getSmartVideoInfo } from '../services/gemini';

const ConverterCard: React.FC = () => {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<ConversionState>('IDLE');
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null);
  const [progress, setProgress] = useState(0);

  const handleConvert = async () => {
    if (!url || !url.includes('youtube.com') && !url.includes('youtu.be')) {
      alert('Por favor, insira um link válido do YouTube.');
      return;
    }

    setStatus('FETCHING');
    
    // Using Gemini to "fetch" smart info
    const info = await getSmartVideoInfo(url);
    
    setMetadata({
      title: info?.title || "Video Selecionado",
      author: info?.author || "Canal YouTube",
      duration: info?.duration || "04:20",
      thumbnail: `https://picsum.photos/seed/${Math.random()}/640/360`,
      viewCount: "1.2M visualizações"
    });

    setStatus('CONVERTING');
    
    // Simulate progress
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setStatus('COMPLETED');
      }
      setProgress(Math.floor(p));
    }, 400);
  };

  const downloadOptions: DownloadOption[] = [
    { quality: '320kbps', format: 'mp3', size: '9.5 MB' },
    { quality: '256kbps', format: 'mp3', size: '7.2 MB' },
    { quality: '128kbps', format: 'mp3', size: '4.1 MB' },
    { quality: '1080p', format: 'mp4', size: '85.2 MB' },
    { quality: '720p', format: 'mp4', size: '42.8 MB' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="glass-morphism rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
        {/* URL Input Section */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Converter para <span className="gradient-text">MP3 & MP4</span>
            </h1>
            <p className="text-zinc-400 text-lg">Insira o link do YouTube abaixo para começar a mágica.</p>
          </div>

          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1 group">
              <input
                type="text"
                placeholder="Cole o link do YouTube aqui..."
                className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-zinc-100 placeholder-zinc-500"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-600 group-focus-within:text-indigo-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
            </div>
            <Button 
              size="lg" 
              onClick={handleConvert}
              isLoading={status === 'FETCHING'}
              disabled={status === 'CONVERTING'}
            >
              Converter
            </Button>
          </div>
        </div>

        {/* Loading / Progress State */}
        {status === 'CONVERTING' && (
          <div className="mt-12 space-y-6 animate-pulse">
            <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-indigo-600 h-full transition-all duration-300" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-center text-zinc-400 font-medium">Processando seu vídeo... {progress}%</p>
          </div>
        )}

        {/* Results Section */}
        {status === 'COMPLETED' && metadata && (
          <div className="mt-12 border-t border-zinc-800 pt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="space-y-4">
                <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl relative group">
                  <img src={metadata.thumbnail} alt={metadata.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                       <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" /></svg>
                    </div>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white">
                    {metadata.duration}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-100 line-clamp-2">{metadata.title}</h3>
                  <p className="text-zinc-500 text-sm">{metadata.author} • {metadata.viewCount}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Escolha o Formato</h4>
                <div className="grid gap-2">
                  {downloadOptions.map((opt, idx) => (
                    <button 
                      key={idx}
                      className="flex items-center justify-between p-4 bg-zinc-800/40 hover:bg-zinc-800 border border-zinc-700 hover:border-indigo-500/50 rounded-xl transition-all group"
                      onClick={() => alert(`Iniciando download de ${metadata.title} em ${opt.quality}...`)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${opt.format === 'mp3' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'}`}>
                          {opt.format === 'mp3' ? (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
                          ) : (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-zinc-200 uppercase">{opt.format} • {opt.quality}</p>
                          <p className="text-xs text-zinc-500">{opt.size}</p>
                        </div>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConverterCard;
