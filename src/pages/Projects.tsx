import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Nexus Dashboard",
    category: "Fintech",
    description: "Plataforma de visualización de datos en tiempo real para análisis de trading de alta frecuencia.",
    image: "https://picsum.photos/seed/nexus/800/600",
    tags: ["React", "D3.js", "WebSockets"],
    link: "#"
  },
  {
    id: 2,
    title: "Aura Commerce",
    category: "E-commerce",
    description: "Solución de comercio electrónico headless construida para rendimiento y escalabilidad.",
    image: "https://picsum.photos/seed/aura/800/600",
    tags: ["Next.js", "Shopify", "Tailwind"],
    link: "#"
  },
  {
    id: 3,
    title: "Zenith AI",
    category: "SaaS",
    description: "Herramienta de generación de contenido impulsada por IA para equipos de marketing.",
    image: "https://picsum.photos/seed/zenith/800/600",
    tags: ["OpenAI", "Node.js", "PostgreSQL"],
    link: "#"
  },
  {
    id: 4,
    title: "Flow State",
    category: "Productividad",
    description: "Aplicación minimalista de gestión de tareas diseñada para el trabajo profundo.",
    image: "https://picsum.photos/seed/flow/800/600",
    tags: ["React Native", "Firebase"],
    link: "#"
  }
];

export default function Projects() {
  return (
    <div className="space-y-12">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">Trabajos Seleccionados</h1>
        <p className="text-zinc-400 text-lg">
          Una colección de proyectos en los que he trabajado, desde paneles empresariales hasta código creativo experimental.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group relative bg-zinc-900/40 border border-white/5 rounded-3xl overflow-hidden hover:border-white/10 transition-all duration-300">
            <div className="aspect-video overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-medium text-indigo-400 uppercase tracking-wider mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold text-zinc-100">{project.title}</h3>
                </div>
                <a href={project.link} className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors">
                  <ArrowUpRight size={20} />
                </a>
              </div>
              <p className="text-zinc-400 mb-6 line-clamp-2">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-zinc-950 rounded-full text-xs text-zinc-500 font-medium border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
