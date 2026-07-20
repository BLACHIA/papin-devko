import { ExternalLink } from 'lucide-react';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const projects = [
  {
    title: 'Portfolio Personnel',
    description:
      'Mon portfolio professionnel construit avec React, Vite et Tailwind CSS. Design moderne avec des animations fluides et une architecture de composants propre.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'TypeScript'],
    gradient: 'from-indigo-500/20 to-purple-500/20',
    border: 'border-indigo-500/20',
    accent: 'text-indigo-400',
    github: 'https://github.com/PapinPhilibert',
    emoji: '🚀',
    status: 'En production',
    statusColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  },
  {
    title: 'Application Full-Stack',
    description:
      'Application web complète avec authentification, gestion des utilisateurs et API REST. Backend Node.js avec PostgreSQL et frontend React.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'React'],
    gradient: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/20',
    accent: 'text-blue-400',
    github: 'https://github.com/PapinPhilibert',
    emoji: '⚡',
    status: 'En développement',
    statusColor: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  },
  {
    title: 'API Laravel + Python',
    description:
      'Microservice combinant Laravel pour l\'API principale et un script Python pour le traitement de données. Déployé avec Docker.',
    tags: ['Laravel', 'Python', 'Docker', 'MySQL'],
    gradient: 'from-red-500/20 to-orange-500/20',
    border: 'border-red-500/20',
    accent: 'text-red-400',
    github: 'https://github.com/PapinPhilibert',
    emoji: '🐍',
    status: 'En développement',
    statusColor: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="font-mono text-purple-400 text-sm uppercase tracking-widest mb-4 block">
            // projets
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Mes <span className="text-gradient">Réalisations</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Des projets concrets qui illustrent mes compétences techniques et ma passion pour le développement.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`card-glow relative glassmorphism rounded-2xl p-6 border ${project.border} bg-gradient-to-br ${project.gradient} hover:-translate-y-2 transition-all duration-300 group`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{project.emoji}</span>
                <span
                  className={`text-xs font-mono px-2.5 py-1 rounded-full border ${project.statusColor}`}
                >
                  {project.status}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-gradient transition-all">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 bg-white/5 text-slate-400 text-xs rounded-full border border-white/5 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 text-sm font-medium ${project.accent} hover:text-white transition-colors`}
                >
                  <GithubIcon className="w-4 h-4" />
                  Code
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-white transition-colors ml-auto"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Voir
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 glassmorphism rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <GithubIcon className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-white font-semibold text-sm">Voir tous mes projets</p>
                <p className="text-slate-500 text-xs font-mono">github.com/PapinPhilibert</p>
              </div>
            </div>
            <a
              href="https://github.com/PapinPhilibert"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-sm hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
