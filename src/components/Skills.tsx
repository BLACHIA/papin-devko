import { useEffect, useRef, useState } from 'react';

const skills = [
  {
    category: 'Frontend',
    color: 'from-blue-500 to-cyan-400',
    glow: 'shadow-blue-500/20',
    icon: '🎨',
    items: [
      { name: 'Next.js', level: 80 },
      { name: 'React', level: 82 },
      { name: 'TypeScript', level: 70 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    category: 'Backend',
    color: 'from-indigo-500 to-purple-500',
    glow: 'shadow-indigo-500/20',
    icon: '⚙️',
    items: [
      { name: 'Node.js', level: 78 },
      { name: 'Laravel', level: 75 },
      { name: 'Python', level: 72 },
      { name: 'REST APIs', level: 80 },
    ],
  },
  {
    category: 'Base de données',
    color: 'from-emerald-500 to-teal-400',
    glow: 'shadow-emerald-500/20',
    icon: '🗄️',
    items: [
      { name: 'PostgreSQL', level: 74 },
      { name: 'MySQL', level: 70 },
      { name: 'MongoDB', level: 60 },
      { name: 'Prisma ORM', level: 65 },
    ],
  },
  {
    category: 'Outils & DevOps',
    color: 'from-orange-500 to-red-400',
    glow: 'shadow-orange-500/20',
    icon: '🛠️',
    items: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Docker', level: 55 },
      { name: 'Linux', level: 65 },
      { name: 'VS Code', level: 90 },
    ],
  },
];

const techBadges = [
  { label: 'Next.js', color: 'bg-white/5 text-slate-300 border-white/10' },
  { label: 'React', color: 'bg-blue-500/10 text-blue-300 border-blue-500/20' },
  { label: 'TypeScript', color: 'bg-blue-600/10 text-blue-400 border-blue-600/20' },
  { label: 'Node.js', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  { label: 'Python', color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' },
  { label: 'Laravel', color: 'bg-red-500/10 text-red-400 border-red-500/20' },
  { label: 'PostgreSQL', color: 'bg-sky-500/10 text-sky-400 border-sky-500/20' },
  { label: 'Tailwind CSS', color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' },
  { label: 'Git', color: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
  { label: 'Docker', color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' },
  { label: 'MySQL', color: 'bg-blue-700/10 text-blue-300 border-blue-700/20' },
  { label: 'REST API', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
];

function SkillBar({ name, level, color }: { name: string; level: number; color: string; }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), 200);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-slate-300">{name}</span>
        <span className="text-xs font-mono text-slate-500">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="font-mono text-indigo-400 text-sm uppercase tracking-widest mb-4 block">
            // compétences
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Mon <span className="text-gradient">Stack Tech</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Les technologies que j'utilise pour créer des produits complets et modernes.
          </p>
        </div>

        {/* Tech badges cloud */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-16">
          {techBadges.map((badge) => (
            <span
              key={badge.label}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-default ${badge.color}`}
            >
              {badge.label}
            </span>
          ))}
        </div>

        {/* Skill cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className={`card-glow glassmorphism rounded-2xl p-6 shadow-xl ${group.glow} hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="font-bold text-white text-sm">{group.category}</h3>
              </div>
              {group.items.map((item) => (
                <SkillBar
                  key={item.name}
                  name={item.name}
                  level={item.level}
                  color={group.color}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
