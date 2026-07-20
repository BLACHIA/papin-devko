import { Mail, MapPin, Send, MessageSquare } from 'lucide-react';
import { useState } from 'react';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'papinphilibert@gmail.com',
    href: 'mailto:papinphilibert@gmail.com',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/PapinPhilibert',
    href: 'https://github.com/PapinPhilibert',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
  {
    icon: MapPin,
    label: 'Localisation',
    value: 'Disponible en remote',
    href: null,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Open mailto with pre-filled content
    const subject = encodeURIComponent(`Message de ${form.name} — Portfolio`);
    const body = encodeURIComponent(`Bonjour Papin,\n\n${form.message}\n\nCordialement,\n${form.name}\n${form.email}`);
    window.location.href = `mailto:papinphilibert@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="font-mono text-indigo-400 text-sm uppercase tracking-widest mb-4 block">
            // contact
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Travaillons <span className="text-gradient">ensemble</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Une idée de projet ? Un poste à pourvoir ? N'hésitez pas à me contacter, je réponds rapidement.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="space-y-5">
            <div className="glassmorphism rounded-2xl p-6 border border-white/5 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-5 h-5 text-indigo-400" />
                <h3 className="text-white font-bold">Toujours disponible</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Que ce soit pour un projet freelance, une opportunité d'emploi, une collaboration
                ou simplement pour discuter tech — mon inbox est ouvert !
              </p>
            </div>

            {contactInfo.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className={`card-glow glassmorphism rounded-xl p-4 border ${item.border} flex items-center gap-4 hover:-translate-y-0.5 transition-all duration-300`}>
                  <div className={`w-10 h-10 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-mono mb-0.5">{item.label}</p>
                    <p className={`text-sm font-medium ${item.color}`}>{item.value}</p>
                  </div>
                </div>
              );
              return item.href ? (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            {/* Availability badge */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl glassmorphism border border-emerald-500/20">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50 animate-pulse" />
              <span className="text-emerald-400 text-sm font-medium">Disponible dès maintenant</span>
            </div>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="glassmorphism rounded-2xl p-7 border border-white/5 space-y-5">
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Send className="w-4 h-4 text-indigo-400" />
              Envoyer un message
            </h3>

            <div>
              <label className="block text-xs font-mono text-slate-500 mb-2 uppercase tracking-wide">
                Votre nom
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                placeholder="Jean Dupont"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-500 mb-2 uppercase tracking-wide">
                Votre email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                placeholder="jean@exemple.com"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-500 mb-2 uppercase tracking-wide">
                Votre message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all resize-none"
                placeholder="Bonjour Papin, j'aimerais discuter d'un projet..."
              />
            </div>

            <button
              type="submit"
              className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                sent
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-[1.02]'
              }`}
            >
              {sent ? (
                <>✅ Message préparé !</>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Envoyer le message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
