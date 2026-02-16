
import React from 'react';
import ConverterCard from './components/ConverterCard';

const FeatureItem: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col items-center text-center group">
    <div className="mb-6 p-4 rounded-2xl bg-indigo-500/10 text-indigo-500 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-zinc-100">{title}</h3>
    <p className="text-zinc-400 leading-relaxed">{description}</p>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-indigo-500/30">
      {/* Navbar */}
      <nav className="border-b border-zinc-800 sticky top-0 z-50 bg-black/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tight text-white">TubeTune</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-zinc-400 hover:text-white transition-colors font-medium">Como Usar</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors font-medium">Formatos</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors font-medium">FAQ</a>
            <button className="bg-zinc-100 text-black px-6 py-2.5 rounded-full font-bold hover:bg-white transition-all">Começar</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="py-16 md:py-24 relative overflow-hidden">
        {/* Decorative Blobs */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <ConverterCard />

        {/* Features Grid */}
        <section className="max-w-7xl mx-auto px-6 mt-32">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold">Por que escolher o <span className="gradient-text">TubeTune</span>?</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Oferecemos a melhor experiência de conversão, aliando velocidade, qualidade e simplicidade.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureItem 
              icon={<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
              title="Velocidade Turbo"
              description="Nossos servidores de alta performance garantem que sua conversão seja concluída em segundos, não minutos."
            />
            <FeatureItem 
              icon={<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
              title="Sem Anúncios Invasivos"
              description="Diferente de outros sites, o TubeTune prioriza sua experiência sem pop-ups chatos ou malware."
            />
            <FeatureItem 
              icon={<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" /></svg>}
              title="IA Inteligente"
              description="Usamos tecnologia Gemini para sugerir automaticamente as melhores tags e metadados para seus arquivos."
            />
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto px-6 mt-32 mb-20">
          <div className="space-y-8">
            <h2 className="text-3xl font-extrabold text-center">Perguntas Frequentes</h2>
            <div className="space-y-4">
              {[
                { q: "É gratuito?", a: "Sim, o TubeTune é 100% gratuito e sempre será." },
                { q: "Quais formatos são suportados?", a: "Atualmente suportamos MP3 (áudio) e MP4 (vídeo) em diversas qualidades." },
                { q: "Há limite de duração?", a: "Você pode converter vídeos de até 2 horas de duração sem custos." },
                { q: "Funciona no celular?", a: "Sim, nosso site é totalmente otimizado para navegadores mobile no Android e iOS." }
              ].map((item, i) => (
                <details key={i} className="group bg-zinc-900/40 border border-zinc-800 rounded-2xl">
                  <summary className="list-none p-6 flex items-center justify-between cursor-pointer">
                    <span className="font-bold text-lg text-zinc-100">{item.q}</span>
                    <span className="transition-transform group-open:rotate-180">
                      <svg className="w-5 h-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-zinc-400">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" /></svg>
              </div>
              <span className="text-xl font-bold">TubeTune</span>
            </div>
            <p className="text-zinc-500 text-sm">A melhor ferramenta online para baixar e converter vídeos do YouTube para música e vídeo de alta qualidade.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Ferramentas</h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">YouTube to MP3</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">YouTube to MP4</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Audio Cutter</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">DMCA</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Idioma</h4>
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <span>Português (Brasil)</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-zinc-800 text-center text-xs text-zinc-600">
          &copy; 2024 TubeTune. Todos os direitos reservados. Não hospedamos arquivos em nossos servidores.
        </div>
      </footer>
    </div>
  );
};

export default App;
