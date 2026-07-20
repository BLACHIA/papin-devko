import { Code2, Layers, Zap, Coffee } from 'lucide-react';

const stats = [
  { label: 'Projets réalisés', value: '10+', icon: '🚀' },
  { label: 'Technologies maîtrisées', value: '12+', icon: '⚡' },
  { label: 'Commits GitHub', value: '200+', icon: '💻' },
  { label: 'Tasses de café', value: '∞', icon: '☕' },
];

const values = [
  {
    icon: Code2,
    title: 'Code propre',
    description: 'J\'écris du code lisible, maintenable et documenté. La qualité prime sur la quantité.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
  },
  {
    icon: Layers,
    title: 'Architecture solide',
    description: 'Je pense l\'architecture avant de coder. Des fondations robustes pour des produits durables.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Chaque milliseconde compte. J\'optimise les performances pour une expérience utilisateur fluide.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },
  {
    icon: Coffee,
    title: 'Apprentissage continu',
    description: 'La tech évolue vite. Je me forme constamment pour rester à la pointe des meilleures pratiques.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="font-mono text-cyan-400 text-sm uppercase tracking-widest mb-4 block">
            // à propos
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Qui suis-<span className="text-gradient">je</span> ?
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Text content */}
          <div className="space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              Je suis <span className="text-white font-semibold">Papin Philibert</span>, développeur
              Full-Stack Junior avec une vraie passion pour la création d'applications web modernes et
              performantes.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Mon parcours couvre l'ensemble de la chaîne de développement : de la conception de bases
              de données avec <span className="text-cyan-400 font-mono">PostgreSQL</span> et{' '}
              <span className="text-red-400 font-mono">Laravel</span>, au développement d'interfaces
              avec <span className="text-blue-400 font-mono">React</span> et{' '}
              <span className="text-white font-mono">Next.js</span>, en passant par des scripts
              d'automatisation en <span className="text-yellow-400 font-mono">Python</span>.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Je suis convaincu qu'un bon développeur ne se contente pas de faire fonctionner le code —
              il le rend <span className="text-white font-medium">élégant, maintenable et scalable</span>.
            </p>

            {/* Terminal card */}
            <div className="glassmorphism rounded-xl p-5 border border-white/5 font-mono text-sm">
              <div className="flex gap-1.5 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
              </div>
              <div className="space-y-1 text-xs">
                <p><span className="text-indigo-400">$</span> <span className="text-slate-300">whoami</span></p>
                <p className="text-emerald-400">→ Papin Philibert</p>
                <p><span className="text-indigo-400">$</span> <span className="text-slate-300">cat role.txt</span></p>
                <p className="text-emerald-400">→ Développeur Full-Stack Junior</p>
                <p><span className="text-indigo-400">$</span> <span className="text-slate-300">echo $STATUS</span></p>
                <p className="text-emerald-400">→ Disponible • Motivé • Prêt à coder <span className="terminal-cursor" /></p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glassmorphism rounded-2xl p-6 border border-white/5 text-center hover:-translate-y-1 transition-all duration-300"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div
              key={v.title}
              className={`card-glow glassmorphism rounded-2xl p-5 border ${v.border} hover:-translate-y-1 transition-all duration-300`}
            >
              <div className={`w-10 h-10 rounded-xl ${v.bg} ${v.border} border flex items-center justify-center mb-4`}>
                <v.icon className={`w-5 h-5 ${v.color}`} />
              </div>
              <h3 className="text-white font-bold text-sm mb-2">{v.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
