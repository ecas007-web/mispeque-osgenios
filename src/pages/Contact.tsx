import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">Trabajemos juntos</h1>
            <p className="text-zinc-400 text-lg">
              ¿Tienes un proyecto en mente? Siempre estoy abierto a discutir nuevas oportunidades e ideas interesantes.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center text-indigo-400 border border-white/5">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Email</p>
                <p className="text-lg font-semibold">hello@eduardo.dev</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center text-indigo-400 border border-white/5">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Ubicación</p>
                <p className="text-lg font-semibold">Madrid, España</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center text-indigo-400 border border-white/5">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Teléfono</p>
                <p className="text-lg font-semibold">+34 600 000 000</p>
              </div>
            </div>
          </div>
        </div>

        <form className="space-y-6 bg-zinc-900/30 p-8 rounded-3xl border border-white/5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Nombre</label>
            <input 
              type="text" 
              className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
              placeholder="Juan Pérez"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Email</label>
            <input 
              type="email" 
              className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
              placeholder="juan@ejemplo.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Mensaje</label>
            <textarea 
              rows={4}
              className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none"
              placeholder="Cuéntame sobre tu proyecto..."
            />
          </div>

          <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-colors">
            Enviar Mensaje
          </button>
        </form>
      </div>
    </div>
  );
}
