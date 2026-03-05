import { Proyecto } from '../lib/supabase';
import { ExternalLink, Github, Code } from 'lucide-react';

type Props = {
    proyecto: Proyecto;
};

const TECNOLOGIA_COLORES: Record<string, string> = {
    'React': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    'Node.js': 'bg-green-500/20 text-green-300 border-green-500/30',
    'TypeScript': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    'Supabase': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    'Tailwind CSS': 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    'PostgreSQL': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    'MongoDB': 'bg-green-600/20 text-green-300 border-green-600/30',
    'JavaScript': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    'HTML5': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    'CSS3': 'bg-blue-600/20 text-blue-300 border-blue-600/30',
    'default': 'bg-slate-500/20 text-slate-300 border-slate-500/30',
};

export function ProjectCard({ proyecto }: Props) {
    const colorClase = (tec: string) => TECNOLOGIA_COLORES[tec] ?? TECNOLOGIA_COLORES['default'];

    return (
        <article className="group relative bg-slate-800/60 border border-slate-700/60 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1">
            {/* Imagen */}
            <div className="relative h-48 overflow-hidden bg-slate-900">
                {proyecto.imagen_url ? (
                    <img
                        src={proyecto.imagen_url}
                        alt={proyecto.titulo}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <Code className="w-12 h-12 text-slate-600" />
                    </div>
                )}
                {/* Destacado badge */}
                {proyecto.destacado && (
                    <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
                        Destacado
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
            </div>

            {/* Contenido */}
            <div className="p-5 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors leading-tight">
                    {proyecto.titulo}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {proyecto.descripcion}
                </p>

                {/* Tecnologías */}
                <div className="flex flex-wrap gap-1.5">
                    {proyecto.tecnologias.map((tec) => (
                        <span
                            key={tec}
                            className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${colorClase(tec)}`}
                        >
                            {tec}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-1 mt-auto">
                    {proyecto.link_demo && (
                        <a
                            href={proyecto.link_demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 font-medium hover:underline transition-colors"
                        >
                            <ExternalLink className="w-4 h-4" />
                            Ver demo
                        </a>
                    )}
                    {proyecto.link_github && (
                        <a
                            href={proyecto.link_github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-300 font-medium hover:underline transition-colors"
                        >
                            <Github className="w-4 h-4" />
                            Código
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
