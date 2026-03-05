import { useState, useEffect } from 'react';
import { supabase, Proyecto } from '../lib/supabase';
import { ProjectCard } from '../components/ProjectCard';
import {
  Github, Linkedin, Mail, Download, ExternalLink,
  ChevronDown, MapPin, Phone, Send, CheckCircle, AlertCircle
} from 'lucide-react';

// --- DATOS DEL PORTAFOLIO ---
const HABILIDADES = [
  {
    categoria: 'Frontend',
    items: [
      { nombre: 'React / Next.js', nivel: 95 },
      { nombre: 'TypeScript', nivel: 90 },
      { nombre: 'HTML5 & CSS3', nivel: 98 },
      { nombre: 'Tailwind CSS', nivel: 92 },
    ],
  },
  {
    categoria: 'Backend',
    items: [
      { nombre: 'Node.js / Express', nivel: 85 },
      { nombre: 'Supabase / PostgreSQL', nivel: 88 },
      { nombre: 'REST APIs', nivel: 90 },
      { nombre: 'GraphQL', nivel: 72 },
    ],
  },
  {
    categoria: 'Herramientas',
    items: [
      { nombre: 'Git / GitHub', nivel: 95 },
      { nombre: 'Vite / Webpack', nivel: 85 },
      { nombre: 'Docker (básico)', nivel: 65 },
      { nombre: 'Figma / Diseño UI', nivel: 80 },
    ],
  },
];

const EXPERIENCIA = [
  {
    empresa: 'TechNova Solutions',
    cargo: 'Senior Frontend Developer',
    periodo: '2021 — Presente',
    descripcion: 'Lideré el desarrollo del sistema de dashboard SaaS en React y TypeScript atendiendo a más de 5.000 usuarios activos. Mejoré el rendimiento en un 40% mediante code splitting y lazy loading.',
  },
  {
    empresa: 'Creatividad Digital S.A.',
    cargo: 'Full Stack Developer',
    periodo: '2018 — 2021',
    descripcion: 'Desarrollé e implementé más de 15 proyectos web para clientes nacionales e internacionales. Implementé integraciones con pasarelas de pago como Stripe y PayPal.',
  },
  {
    empresa: 'StartUp Hub Bogotá',
    cargo: 'Junior Frontend Developer',
    periodo: '2015 — 2018',
    descripcion: 'Colaboré en el desarrollo de aplicaciones web SPA con Angular y Vue.js. Participé en el ciclo completo de desarrollo bajo metodología SCRUM.',
  },
];

// --- COMPONENTES INTERNOS ---
function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4"
    >
      {/* Fondo animado */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950/30 to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(99,102,241,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(168,85,247,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%236366f1%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />

      <div className="relative max-w-4xl mx-auto text-center z-10 pt-20">
        {/* Avatar */}
        <div className="relative inline-block mb-8">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-1 shadow-2xl shadow-indigo-500/30">
            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
              <span className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-indigo-300 to-purple-400">
                EC
              </span>
            </div>
          </div>
          <span className="absolute -bottom-1 -right-1 bg-green-500 border-2 border-slate-900 rounded-full w-5 h-5 shadow-md" title="Disponible para proyectos" />
        </div>

        {/* Texto hero */}
        <div className="space-y-4 mb-8">
          <p className="text-indigo-400 font-semibold tracking-widest text-sm uppercase">
            Desarrollador Web Full Stack
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
            Hola, soy{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Eduardo Castro
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Creo experiencias digitales elegantes y funcionales. Especializado en React, Node.js y
            diseño de interfaces modernas que los usuarios adoran.
          </p>
        </div>

        {/* Botones CTA */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <a
            href="#proyectos"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Ver proyectos
          </a>
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-7 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 hover:border-slate-600 transition-all hover:-translate-y-0.5 flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            Contactar
          </a>
          <a
            href="#"
            className="px-7 py-3.5 bg-transparent border border-slate-600 hover:border-indigo-500 text-slate-300 hover:text-indigo-300 font-semibold rounded-xl transition-all hover:-translate-y-0.5 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Descargar CV
          </a>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-4">
          {[
            { href: 'https://github.com', icon: <Github className="w-5 h-5" />, label: 'GitHub' },
            { href: 'https://linkedin.com', icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn' },
            { href: 'mailto:eduardo.castro@example.com', icon: <Mail className="w-5 h-5" />, label: 'Email' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-10 h-10 bg-slate-800 border border-slate-700 hover:border-indigo-500 hover:bg-indigo-600 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-all"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Flecha scroll */}
        <div className="hidden md:flex justify-center mt-16 animate-bounce">
          <button
            onClick={() => document.getElementById('sobre-mi')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Ir a sobre mí"
            className="text-slate-600 hover:text-indigo-400 transition-colors"
          >
            <ChevronDown className="w-7 h-7" />
          </button>
        </div>
      </div>
    </section>
  );
}

function SobreMiSection() {
  return (
    <section id="sobre-mi" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader titulo="Sobre mí" subtitulo="Mi historia" />
        <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
          {/* Imagen / ilustración */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-sm mx-auto">
              <div className="absolute inset-4 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-500/30" />
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                  <span className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-purple-500">EC</span>
                </div>
              </div>
              {/* Tarjeta flotante experiencia */}
              <div className="absolute -bottom-4 -right-4 bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-xl">
                <p className="text-3xl font-black text-white">+10</p>
                <p className="text-xs text-slate-400">años de experiencia</p>
              </div>
              <div className="absolute -top-4 -left-4 bg-indigo-600 rounded-2xl p-4 shadow-xl">
                <p className="text-3xl font-black text-white">+50</p>
                <p className="text-xs text-indigo-200">proyectos completados</p>
              </div>
            </div>
          </div>

          {/* Texto */}
          <div className="space-y-6">
            <p className="text-slate-300 leading-relaxed text-lg">
              Soy un desarrollador web <strong className="text-white">Full Stack</strong> con más de
              10 años de experiencia creando aplicaciones web modernas, escalables y de alto rendimiento.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Apasionado por la tecnología y el diseño, me especializo en convertir ideas complejas en
              productos digitales intuitivos. He trabajado con startups y empresas consolidadas, siempre
              con foco en la calidad del código y la experiencia del usuario.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Cuando no estoy programando, me encontrarás explorando nuevas tecnologías, contribuyendo
              a proyectos open source o compartiendo conocimiento en mi blog técnico.
            </p>

            {/* Info personal */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: 'Nombre', valor: 'Eduardo Castro' },
                { label: 'Rol', valor: 'Full Stack Dev' },
                { label: 'Educación', valor: 'Ing. en Sistemas' },
                { label: 'Estado', valor: '✅ Disponible' },
              ].map((item) => (
                <div key={item.label} className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/60">
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{item.label}</p>
                  <p className="text-white font-semibold mt-0.5">{item.valor}</p>
                </div>
              ))}
            </div>

            {/* Experiencia */}
            <div className="space-y-4 pt-2">
              <h3 className="text-white font-bold text-lg">Experiencia laboral</h3>
              {EXPERIENCIA.map((exp) => (
                <div key={exp.empresa} className="border-l-2 border-indigo-500/50 pl-4 py-1">
                  <div className="flex flex-wrap items-start justify-between gap-1">
                    <div>
                      <p className="text-white font-semibold">{exp.cargo}</p>
                      <p className="text-indigo-400 text-sm">{exp.empresa}</p>
                    </div>
                    <span className="text-xs text-slate-500 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-full">
                      {exp.periodo}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm mt-1.5 leading-relaxed">{exp.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HabilidadesSection() {
  return (
    <section id="habilidades" className="py-24 px-4 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader titulo="Habilidades" subtitulo="Mi stack tecnológico" />
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {HABILIDADES.map((grupo) => (
            <div key={grupo.categoria} className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 hover:border-indigo-500/40 transition-colors">
              <h3 className="text-indigo-400 font-bold text-lg mb-6">{grupo.categoria}</h3>
              <div className="space-y-5">
                {grupo.items.map((skill) => (
                  <div key={skill.nombre}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-300 font-medium">{skill.nombre}</span>
                      <span className="text-slate-500">{skill.nivel}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.nivel}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProyectosSection() {
  const [proyectos, setProyectos] = useState<Proyecto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filtro, setFiltro] = useState<'todos' | 'destacados'>('todos');

  useEffect(() => {
    async function cargarProyectos() {
      setCargando(true);
      const { data, error } = await supabase
        .from('proyectos')
        .select('*')
        .order('orden', { ascending: true });
      if (error) {
        setError('No se pudieron cargar los proyectos. Intenta más tarde.');
      } else {
        setProyectos(data ?? []);
      }
      setCargando(false);
    }
    cargarProyectos();
  }, []);

  const proyectosFiltrados = filtro === 'destacados'
    ? proyectos.filter((p) => p.destacado)
    : proyectos;

  return (
    <section id="proyectos" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader titulo="Proyectos" subtitulo="Mi trabajo más reciente" />

        {/* Filtros */}
        <div className="flex justify-center gap-3 mt-8 mb-12">
          {(['todos', 'destacados'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all capitalize ${filtro === f
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700 hover:border-slate-600'
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {cargando && (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="flex items-center gap-3 bg-red-900/30 border border-red-700/50 rounded-xl p-4 max-w-md mx-auto">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}

        {!cargando && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {proyectosFiltrados.map((proyecto) => (
              <ProjectCard key={proyecto.id} proyecto={proyecto} />
            ))}
          </div>
        )}

        {!cargando && !error && proyectosFiltrados.length === 0 && (
          <p className="text-center text-slate-500 py-16">No hay proyectos que mostrar.</p>
        )}
      </div>
    </section>
  );
}

type FormState = { nombre: string; email: string; asunto: string; mensaje: string };
type SendStatus = 'idle' | 'loading' | 'success' | 'error';

function ContactoSection() {
  const [form, setForm] = useState<FormState>({ nombre: '', email: '', asunto: '', mensaje: '' });
  const [status, setStatus] = useState<SendStatus>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Simulación de envío (se puede integrar con Resend u otro servicio de email)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
    setForm({ nombre: '', email: '', asunto: '', mensaje: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section id="contacto" className="py-24 px-4 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader titulo="Contacto" subtitulo="¿Hablamos?" />
        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* Info */}
          <div className="space-y-8">
            <p className="text-slate-300 text-lg leading-relaxed">
              Estoy disponible para proyectos freelance, colaboraciones y oportunidades de trabajo.
              No dudes en escribirme, respondemos en menos de 24 horas.
            </p>
            <div className="space-y-4">
              {[
                { icon: <Mail className="w-5 h-5" />, titulo: 'Email', valor: 'eduardo.castro@example.com', href: 'mailto:eduardo.castro@example.com' },
                { icon: <Phone className="w-5 h-5" />, titulo: 'Teléfono', valor: '+57 300 123 4567', href: 'tel:+573001234567' },
                { icon: <MapPin className="w-5 h-5" />, titulo: 'Ubicación', valor: 'Bogotá, Colombia 🇨🇴', href: null },
              ].map((item) => (
                <div key={item.titulo} className="flex items-center gap-4 bg-slate-800/60 rounded-xl p-4 border border-slate-700/60">
                  <div className="w-10 h-10 bg-indigo-600/20 border border-indigo-500/30 rounded-lg flex items-center justify-center text-indigo-400 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-wider">{item.titulo}</p>
                    {item.href ? (
                      <a href={item.href} className="text-slate-200 font-medium hover:text-indigo-300 transition-colors">{item.valor}</a>
                    ) : (
                      <p className="text-slate-200 font-medium">{item.valor}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formulario */}
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 md:p-8">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 text-center py-8">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-white text-xl font-bold">¡Mensaje enviado!</h3>
                <p className="text-slate-400">Gracias por escribirme. Te contactaré pronto.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nombre" className="block text-sm text-slate-400 mb-1.5 font-medium">Nombre</label>
                    <input
                      id="nombre" name="nombre" type="text" required
                      value={form.nombre} onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full bg-slate-900/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-slate-400 mb-1.5 font-medium">Email</label>
                    <input
                      id="email" name="email" type="email" required
                      value={form.email} onChange={handleChange}
                      placeholder="tu@email.com"
                      className="w-full bg-slate-900/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="asunto" className="block text-sm text-slate-400 mb-1.5 font-medium">Asunto</label>
                  <input
                    id="asunto" name="asunto" type="text" required
                    value={form.asunto} onChange={handleChange}
                    placeholder="¿De qué se trata?"
                    className="w-full bg-slate-900/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="mensaje" className="block text-sm text-slate-400 mb-1.5 font-medium">Mensaje</label>
                  <textarea
                    id="mensaje" name="mensaje" required rows={5}
                    value={form.mensaje} onChange={handleChange}
                    placeholder="Cuéntame sobre tu proyecto..."
                    className="w-full bg-slate-900/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-indigo-500/20 flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Enviar mensaje
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8 px-4 text-center">
      <p className="text-slate-500 text-sm">
        © {new Date().getFullYear()} <span className="text-indigo-400 font-semibold">Eduardo Castro</span>. Todos los derechos reservados.
      </p>
      <p className="text-slate-600 text-xs mt-1">Hecho con React & Supabase ❤️</p>
    </footer>
  );
}

function SectionHeader({ titulo, subtitulo }: { titulo: string; subtitulo: string }) {
  return (
    <div className="text-center">
      <p className="text-indigo-400 font-semibold tracking-widest text-xs uppercase mb-2">{subtitulo}</p>
      <h2 className="text-3xl md:text-4xl font-extrabold text-white">{titulo}</h2>
      <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-4" />
    </div>
  );
}

// --- PÁGINA PRINCIPAL ---
export default function Home() {
  return (
    <main className="bg-slate-900 text-white">
      <HeroSection />
      <SobreMiSection />
      <HabilidadesSection />
      <ProyectosSection />
      <ContactoSection />
      <Footer />
    </main>
  );
}
