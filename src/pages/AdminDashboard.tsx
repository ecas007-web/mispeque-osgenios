import { useState, useEffect, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase, Proyecto } from '../lib/supabase';
import {
    LayoutDashboard, Plus, Pencil, Trash2, X, Save, AlertCircle,
    CheckCircle, ExternalLink, Github, LogOut, Eye, EyeOff, Code2, ArrowLeft
} from 'lucide-react';

type ProyectoForm = Omit<Proyecto, 'id' | 'created_at' | 'updated_at'>;

const FORM_INICIAL: ProyectoForm = {
    titulo: '',
    descripcion: '',
    tecnologias: [],
    imagen_url: '',
    link_demo: '',
    link_github: '',
    destacado: false,
    orden: 0,
};

type Notificacion = { tipo: 'exito' | 'error'; mensaje: string } | null;

export default function AdminDashboard() {
    const { user, signOut } = useAuth();
    const [proyectos, setProyectos] = useState<Proyecto[]>([]);
    const [cargando, setCargando] = useState(true);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [editando, setEditando] = useState<Proyecto | null>(null);
    const [form, setForm] = useState<ProyectoForm>(FORM_INICIAL);
    const [tecInput, setTecInput] = useState('');
    const [guardando, setGuardando] = useState(false);
    const [eliminando, setEliminando] = useState<string | null>(null);
    const [confirmarElim, setConfirmarElim] = useState<Proyecto | null>(null);
    const [notificacion, setNotificacion] = useState<Notificacion>(null);

    const mostrarNotif = (tipo: 'exito' | 'error', mensaje: string) => {
        setNotificacion({ tipo, mensaje });
        setTimeout(() => setNotificacion(null), 4000);
    };

    // Cargar proyectos
    const cargarProyectos = async () => {
        setCargando(true);
        const { data, error } = await supabase.from('proyectos').select('*').order('orden');
        if (!error) setProyectos(data ?? []);
        setCargando(false);
    };

    useEffect(() => { cargarProyectos(); }, []);

    // Abrir modal para crear
    const abrirCrear = () => {
        setEditando(null);
        setForm(FORM_INICIAL);
        setTecInput('');
        setModalAbierto(true);
    };

    // Abrir modal para editar
    const abrirEditar = (p: Proyecto) => {
        setEditando(p);
        setForm({
            titulo: p.titulo,
            descripcion: p.descripcion,
            tecnologias: [...p.tecnologias],
            imagen_url: p.imagen_url ?? '',
            link_demo: p.link_demo ?? '',
            link_github: p.link_github ?? '',
            destacado: p.destacado,
            orden: p.orden,
        });
        setTecInput('');
        setModalAbierto(true);
    };

    // Añadir tecnología
    const agregarTec = () => {
        const tec = tecInput.trim();
        if (tec && !form.tecnologias.includes(tec)) {
            setForm((f) => ({ ...f, tecnologias: [...f.tecnologias, tec] }));
        }
        setTecInput('');
    };

    const eliminarTec = (tec: string) => {
        setForm((f) => ({ ...f, tecnologias: f.tecnologias.filter((t) => t !== tec) }));
    };

    // Guardar (crear o actualizar)
    const handleGuardar = async (e: FormEvent) => {
        e.preventDefault();
        setGuardando(true);

        const payload = {
            ...form,
            imagen_url: form.imagen_url || null,
            link_demo: form.link_demo || null,
            link_github: form.link_github || null,
        };

        if (editando) {
            const { error } = await supabase.from('proyectos').update(payload).eq('id', editando.id);
            if (error) {
                mostrarNotif('error', 'Error al actualizar el proyecto.');
            } else {
                mostrarNotif('exito', 'Proyecto actualizado correctamente.');
                setModalAbierto(false);
                cargarProyectos();
            }
        } else {
            const { error } = await supabase.from('proyectos').insert(payload);
            if (error) {
                mostrarNotif('error', 'Error al crear el proyecto.');
            } else {
                mostrarNotif('exito', 'Proyecto creado correctamente.');
                setModalAbierto(false);
                cargarProyectos();
            }
        }
        setGuardando(false);
    };

    // Eliminar
    const handleEliminar = async () => {
        if (!confirmarElim) return;
        setEliminando(confirmarElim.id);
        const { error } = await supabase.from('proyectos').delete().eq('id', confirmarElim.id);
        if (error) {
            mostrarNotif('error', 'Error al eliminar el proyecto.');
        } else {
            mostrarNotif('exito', `"${confirmarElim.titulo}" eliminado.`);
            cargarProyectos();
        }
        setEliminando(null);
        setConfirmarElim(null);
    };

    return (
        <div className="min-h-screen bg-slate-950">
            {/* Top bar admin */}
            <header className="bg-slate-900 border-b border-slate-800 px-4 md:px-8 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <Code2 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-white font-bold text-sm md:text-base flex items-center gap-2">
                                <LayoutDashboard className="w-4 h-4 text-indigo-400" />
                                Panel de Administración
                            </h1>
                            <p className="text-slate-500 text-xs">{user?.email}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link
                            to="/"
                            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span className="hidden md:inline">Ver portafolio</span>
                        </Link>
                        <button
                            onClick={signOut}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                            <span className="hidden md:inline">Salir</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
                {/* Notificaciones */}
                {notificacion && (
                    <div
                        className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl border transition-all ${notificacion.tipo === 'exito'
                                ? 'bg-green-900/90 border-green-700 text-green-300'
                                : 'bg-red-900/90 border-red-700 text-red-300'
                            }`}
                    >
                        {notificacion.tipo === 'exito' ? (
                            <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        ) : (
                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        )}
                        <p className="text-sm font-medium">{notificacion.mensaje}</p>
                    </div>
                )}

                {/* Header y botón */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Proyectos</h2>
                        <p className="text-slate-400 text-sm mt-0.5">
                            {proyectos.length} proyecto{proyectos.length !== 1 ? 's' : ''} en total
                        </p>
                    </div>
                    <button
                        onClick={abrirCrear}
                        className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-all shadow-md hover:shadow-indigo-500/20"
                    >
                        <Plus className="w-4 h-4" />
                        Nuevo proyecto
                    </button>
                </div>

                {/* Lista de proyectos */}
                {cargando ? (
                    <div className="flex justify-center py-24">
                        <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : proyectos.length === 0 ? (
                    <div className="text-center py-24 border-2 border-dashed border-slate-800 rounded-2xl">
                        <Code2 className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                        <p className="text-slate-500 mb-4">No hay proyectos todavía.</p>
                        <button onClick={abrirCrear} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-all">
                            Crear el primero
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {proyectos.map((p) => (
                            <div
                                key={p.id}
                                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center gap-4 hover:border-slate-700 transition-colors"
                            >
                                {/* Imagen thumbnail */}
                                <div className="w-full md:w-24 h-24 rounded-xl overflow-hidden bg-slate-800 flex-shrink-0">
                                    {p.imagen_url ? (
                                        <img src={p.imagen_url} alt={p.titulo} className="w-full h-full object-cover" loading="lazy" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Code2 className="w-8 h-8 text-slate-700" />
                                        </div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h3 className="text-white font-bold truncate">{p.titulo}</h3>
                                        {p.destacado && (
                                            <span className="text-xs bg-indigo-600/30 text-indigo-300 border border-indigo-600/40 px-2 py-0.5 rounded-full font-medium">
                                                Destacado
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-slate-400 text-sm mt-1 line-clamp-2">{p.descripcion}</p>
                                    <div className="flex flex-wrap gap-1.5 mt-2">
                                        {p.tecnologias.slice(0, 5).map((t) => (
                                            <span key={t} className="text-xs bg-slate-800 border border-slate-700 text-slate-400 px-2 py-0.5 rounded-full">{t}</span>
                                        ))}
                                        {p.tecnologias.length > 5 && (
                                            <span className="text-xs text-slate-600">+{p.tecnologias.length - 5}</span>
                                        )}
                                    </div>
                                </div>

                                {/* Links externos */}
                                <div className="flex gap-2 flex-shrink-0">
                                    {p.link_demo && (
                                        <a href={p.link_demo} target="_blank" rel="noopener noreferrer"
                                            className="w-8 h-8 bg-slate-800 border border-slate-700 hover:border-indigo-500 hover:text-indigo-400 text-slate-500 rounded-lg flex items-center justify-center transition-colors"
                                            title="Ver demo"
                                        >
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                    )}
                                    {p.link_github && (
                                        <a href={p.link_github} target="_blank" rel="noopener noreferrer"
                                            className="w-8 h-8 bg-slate-800 border border-slate-700 hover:border-slate-500 hover:text-white text-slate-500 rounded-lg flex items-center justify-center transition-colors"
                                            title="Ver código"
                                        >
                                            <Github className="w-3.5 h-3.5" />
                                        </a>
                                    )}
                                </div>

                                {/* Acciones */}
                                <div className="flex gap-2 flex-shrink-0">
                                    <button
                                        onClick={() => abrirEditar(p)}
                                        className="flex items-center gap-1.5 px-3 py-2 text-sm text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors"
                                    >
                                        <Pencil className="w-3.5 h-3.5" />
                                        Editar
                                    </button>
                                    <button
                                        onClick={() => setConfirmarElim(p)}
                                        className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-400 hover:text-red-300 bg-red-900/20 hover:bg-red-900/40 border border-red-900/40 rounded-xl transition-colors"
                                        disabled={eliminando === p.id}
                                    >
                                        {eliminando === p.id ? (
                                            <div className="w-3.5 h-3.5 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <Trash2 className="w-3.5 h-3.5" />
                                        )}
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Modal Crear/Editar */}
            {modalAbierto && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <div className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl my-4">
                        {/* Header modal */}
                        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
                            <h2 className="text-lg font-bold text-white">
                                {editando ? 'Editar proyecto' : 'Nuevo proyecto'}
                            </h2>
                            <button
                                onClick={() => setModalAbierto(false)}
                                className="w-8 h-8 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg flex items-center justify-center transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Formulario */}
                        <form onSubmit={handleGuardar} className="px-6 py-6 space-y-5 max-h-[75vh] overflow-y-auto">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1.5 font-medium">Título *</label>
                                <input
                                    type="text" required
                                    value={form.titulo}
                                    onChange={(e) => setForm((f) => ({ ...f, titulo: e.target.value }))}
                                    placeholder="Nombre del proyecto"
                                    className="w-full bg-slate-800 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-slate-400 mb-1.5 font-medium">Descripción *</label>
                                <textarea
                                    required rows={4}
                                    value={form.descripcion}
                                    onChange={(e) => setForm((f) => ({ ...f, descripcion: e.target.value }))}
                                    placeholder="Describe el proyecto..."
                                    className="w-full bg-slate-800 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors resize-none"
                                />
                            </div>

                            {/* Tecnologías */}
                            <div>
                                <label className="block text-sm text-slate-400 mb-1.5 font-medium">Tecnologías</label>
                                <div className="flex gap-2 mb-2">
                                    <input
                                        type="text"
                                        value={tecInput}
                                        onChange={(e) => setTecInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') { e.preventDefault(); agregarTec(); }
                                        }}
                                        placeholder="Ej: React, Node.js..."
                                        className="flex-1 bg-slate-800 border border-slate-700 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
                                    />
                                    <button
                                        type="button"
                                        onClick={agregarTec}
                                        className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded-xl transition-colors font-medium"
                                    >
                                        Añadir
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {form.tecnologias.map((tec) => (
                                        <span
                                            key={tec}
                                            className="flex items-center gap-1.5 text-xs bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 px-3 py-1 rounded-full"
                                        >
                                            {tec}
                                            <button type="button" onClick={() => eliminarTec(tec)} className="hover:text-white transition-colors">
                                                <X className="w-3 h-3" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-slate-400 mb-1.5 font-medium">URL Imagen</label>
                                    <input
                                        type="url"
                                        value={form.imagen_url ?? ''}
                                        onChange={(e) => setForm((f) => ({ ...f, imagen_url: e.target.value }))}
                                        placeholder="https://..."
                                        className="w-full bg-slate-800 border border-slate-700 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-slate-400 mb-1.5 font-medium">Orden</label>
                                    <input
                                        type="number" min={0}
                                        value={form.orden}
                                        onChange={(e) => setForm((f) => ({ ...f, orden: parseInt(e.target.value) || 0 }))}
                                        className="w-full bg-slate-800 border border-slate-700 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-slate-400 mb-1.5 font-medium">Link Demo</label>
                                    <input
                                        type="url"
                                        value={form.link_demo ?? ''}
                                        onChange={(e) => setForm((f) => ({ ...f, link_demo: e.target.value }))}
                                        placeholder="https://..."
                                        className="w-full bg-slate-800 border border-slate-700 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-slate-400 mb-1.5 font-medium">Link GitHub</label>
                                    <input
                                        type="url"
                                        value={form.link_github ?? ''}
                                        onChange={(e) => setForm((f) => ({ ...f, link_github: e.target.value }))}
                                        placeholder="https://github.com/..."
                                        className="w-full bg-slate-800 border border-slate-700 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Destacado toggle */}
                            <label className="flex items-center gap-3 cursor-pointer">
                                <div
                                    onClick={() => setForm((f) => ({ ...f, destacado: !f.destacado }))}
                                    className={`relative w-12 h-6 rounded-full transition-colors ${form.destacado ? 'bg-indigo-600' : 'bg-slate-700'
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.destacado ? 'translate-x-7' : 'translate-x-1'
                                            }`}
                                    />
                                </div>
                                <span className="text-slate-300 text-sm font-medium">Marcar como destacado</span>
                            </label>

                            {/* Botones footer */}
                            <div className="flex gap-3 pt-2 border-t border-slate-800 mt-2">
                                <button
                                    type="button"
                                    onClick={() => setModalAbierto(false)}
                                    className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl font-semibold text-sm transition-colors border border-slate-700"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={guardando}
                                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-indigo-500/20"
                                >
                                    {guardando ? (
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <Save className="w-4 h-4" />
                                            {editando ? 'Guardar cambios' : 'Crear proyecto'}
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal confirmación eliminar */}
            {confirmarElim && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
                        <div className="w-12 h-12 bg-red-900/40 rounded-xl flex items-center justify-center mx-auto mb-4">
                            <Trash2 className="w-6 h-6 text-red-400" />
                        </div>
                        <h3 className="text-white text-lg font-bold text-center">¿Eliminar proyecto?</h3>
                        <p className="text-slate-400 text-sm text-center mt-2">
                            Esta acción eliminará permanentemente <strong className="text-white">"{confirmarElim.titulo}"</strong>.
                            No se puede deshacer.
                        </p>
                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setConfirmarElim(null)}
                                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold text-sm transition-colors border border-slate-700"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleEliminar}
                                className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold text-sm transition-colors"
                            >
                                Sí, eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
