import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Code2, LogIn, UserPlus, AlertCircle, Eye, EyeOff } from 'lucide-react';

type Modo = 'login' | 'registro';

export default function Login() {
    const navigate = useNavigate();
    const { signIn, signUp } = useAuth();
    const [modo, setModo] = useState<Modo>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mostrarPass, setMostrarPass] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [mensajeExito, setMensajeExito] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);
        setMensajeExito(null);
        setLoading(true);

        if (password.length < 6) {
            setError('La contraseña debe tener al menos 6 caracteres.');
            setLoading(false);
            return;
        }

        if (modo === 'login') {
            const { error } = await signIn(email, password);
            if (error) {
                setError('Credenciales incorrectas. Verifica tu email y contraseña.');
            } else {
                navigate('/admin');
            }
        } else {
            const { error } = await signUp(email, password);
            if (error) {
                setError(`Error al registrarse: ${error}`);
            } else {
                setMensajeExito('Cuenta creada. Revisa tu email para confirmar y luego inicia sesión.');
                setModo('login');
                setPassword('');
            }
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-12">
            {/* Fondo decorativo */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.12),transparent_60%)]" />

            <div className="relative w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/40 transition-shadow">
                            <Code2 className="w-6 h-6 text-white" />
                        </div>
                    </Link>
                    <h1 className="text-2xl font-extrabold text-white">
                        {modo === 'login' ? 'Acceso Administrador' : 'Crear Cuenta'}
                    </h1>
                    <p className="text-slate-400 text-sm mt-2">
                        {modo === 'login'
                            ? 'Ingresa tus credenciales para gestionar el portafolio'
                            : 'Crea una cuenta de administrador'}
                    </p>
                </div>

                {/* Tarjeta */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
                    {/* Tabs */}
                    <div className="flex rounded-xl bg-slate-800/60 border border-slate-700 p-1 mb-6">
                        <button
                            onClick={() => { setModo('login'); setError(null); setMensajeExito(null); }}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${modo === 'login'
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            <LogIn className="w-4 h-4" />
                            Iniciar sesión
                        </button>
                        <button
                            onClick={() => { setModo('registro'); setError(null); setMensajeExito(null); }}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${modo === 'registro'
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            <UserPlus className="w-4 h-4" />
                            Registrarse
                        </button>
                    </div>

                    {/* Mensajes */}
                    {error && (
                        <div className="flex items-start gap-3 bg-red-900/30 border border-red-700/50 rounded-xl p-3.5 mb-5">
                            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                            <p className="text-red-300 text-sm">{error}</p>
                        </div>
                    )}
                    {mensajeExito && (
                        <div className="flex items-start gap-3 bg-green-900/30 border border-green-700/50 rounded-xl p-3.5 mb-5">
                            <AlertCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                            <p className="text-green-300 text-sm">{mensajeExito}</p>
                        </div>
                    )}

                    {/* Formulario */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-sm text-slate-400 mb-1.5 font-medium">
                                Correo electrónico
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@tuemail.com"
                                className="w-full bg-slate-800 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm text-slate-400 mb-1.5 font-medium">
                                Contraseña
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={mostrarPass ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Mínimo 6 caracteres"
                                    className="w-full bg-slate-800 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 text-white placeholder-slate-600 rounded-xl px-4 py-3 pr-12 text-sm outline-none transition-colors"
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarPass(!mostrarPass)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                                    aria-label={mostrarPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                >
                                    {mostrarPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 mt-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-indigo-500/20 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : modo === 'login' ? (
                                <>
                                    <LogIn className="w-4 h-4" />
                                    Iniciar sesión
                                </>
                            ) : (
                                <>
                                    <UserPlus className="w-4 h-4" />
                                    Crear cuenta
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Volver */}
                <p className="text-center mt-6 text-sm text-slate-500">
                    <Link to="/" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                        ← Volver al portafolio
                    </Link>
                </p>
            </div>
        </div>
    );
}
