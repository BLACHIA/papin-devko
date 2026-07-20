import { Mail, ArrowDown, Sparkles } from 'lucide-react';

const AVATAR_URL =
  'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/560562584_1334126594952230_5755929463692390145_n.png?stp=dst-jpg_tt6&cstp=mx1152x896&ctp=s1152x896&_nc_cat=105&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=xBjR-lLLZOAQ7kNvwF-D_MW&_nc_oc=Adrfw3v6uraLipqexyhlOjuO4JJ-HGybGZd6aJrP-ngKZW1rS5lvb0LRB2yzRLCQbrE&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=-tOrXu0yHw2QKyiRZFuwWg&_nc_ss=7b2a8&oh=00_AQArvacy6rrHo7-9Kb3bkMnOli5L3gd_oPnC8oZRkNTbMw&oe=6A645FC3';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid">
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full animate-glow-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute top-1/3 -right-32 w-80 h-80 rounded-full animate-glow-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animationDelay: '1.5s',
          }}
        />
        <div
          className="absolute -bottom-20 left-1/2 w-72 h-72 rounded-full animate-glow-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animationDelay: '3s',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge disponibility */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism mb-8 text-sm text-indigo-300 font-mono border border-indigo-500/20">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Disponible pour de nouveaux projets</span>
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50 animate-pulse" />
        </div>

        {/* Avatar */}
        <div className="relative inline-block mb-8 animate-float">
          <div className="w-36 h-36 mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/30 ring-2 ring-white/10">
            <img
              src={AVATAR_URL}
              alt="Papin Philibert"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                if (target.parentElement) {
                  target.parentElement.innerHTML =
                    '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#6366f1,#a855f7);color:white;font-size:2.5rem;font-weight:900;">PP</div>';
                }
              }}
            />
          </div>
          {/* Status dot */}
          <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-emerald-400 border-2 border-[#0a0a0f] shadow-lg shadow-emerald-400/50 animate-pulse" />
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4 text-white leading-tight">
          Papin{' '}
          <span className="text-gradient">Philibert</span>
        </h1>

        {/* Title */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent to-indigo-500/50" />
          <p className="font-mono text-base sm:text-lg text-slate-400">
            <span className="text-indigo-400">{'< '}</span>
            Développeur Full-Stack Junior
            <span className="text-indigo-400">{' />'}</span>
          </p>
          <div className="h-px flex-1 max-w-16 bg-gradient-to-l from-transparent to-indigo-500/50" />
        </div>

        {/* Description */}
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Je conçois et développe des applications web performantes et élégantes, du{' '}
          <span className="text-white font-medium">backend robuste</span> à l'
          <span className="text-white font-medium">interface utilisateur soignée</span>.
          Passionné par la technologie et l'open source.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#projects"
            className="group px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Voir mes projets
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href="https://github.com/PapinPhilibert"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-xl glassmorphism text-white font-semibold text-sm hover:bg-white/10 hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-white/10"
          >
            <GithubIcon className="w-4 h-4" />
            GitHub
          </a>
          <a
            href="mailto:papinphilibert@gmail.com"
            className="px-7 py-3.5 rounded-xl glassmorphism text-white font-semibold text-sm hover:bg-white/10 hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-white/10"
          >
            <Mail className="w-4 h-4" />
            papinphilibert@gmail.com
          </a>
        </div>

        {/* Scroll hint */}
        <div className="flex flex-col items-center gap-2 text-slate-600 animate-bounce">
          <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
}
