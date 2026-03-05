import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Code2, LogOut, Shield } from 'lucide-react';

const navLinks = [
    { href: '/#inicio', label: 'Inicio' },
    { href: '/#sobre-mi', label: 'Sobre mí' },
    { href: '/#habilidades', label: 'Habilidades' },
    { href: '/#proyectos', label: 'Proyectos' },
    { href: '/#contacto', label: 'Contacto' },
];

export function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const [scrollado, setScrollado] = useState(false);
    const { session, signOut } = useAuth();
    const location = useLocation();
    const esAdmin = location.pathname.startsWith('/admin');

    useEffect(() => {
        const handleScroll = () => setScrollado(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollASeccion = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const id = href.split('#')[1];
        if (id) {
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
                setMenuAbierto(false);
            }
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrollado
                    ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-slate-800'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-indigo-500/40 transition-shadow">
                            <Code2 className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-white font-bold text-lg">
                            Eduardo<span className="text-indigo-400">Castro</span>
                        </span>
                    </Link>

                    {/* Links desktop */}
                    {!esAdmin && (
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => scrollASeccion(e, link.href)}
                                    className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all duration-200 text-sm font-medium"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    )}

                    {/* Acciones */}
                    <div className="flex items-center gap-3">
                        {session ? (
                            <div className="flex items-center gap-2">
                                <Link
                                    to="/admin"
                                    className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-300 hover:text-white border border-indigo-700 hover:bg-indigo-700/40 rounded-lg transition-all"
                                >
                                    <Shield className="w-4 h-4" />
                                    <span>Admin</span>
                                </Link>
                                <button
                                    onClick={signOut}
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-all"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span className="hidden md:inline">Salir</span>
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all shadow-md hover:shadow-indigo-500/30"
                            >
                                <Shield className="w-4 h-4" />
                                Admin
                            </Link>
                        )}

                        {/* Hamburguesa móvil */}
                        <button
                            onClick={() => setMenuAbierto(!menuAbierto)}
                            className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                            aria-label="Abrir menú"
                        >
                            {menuAbierto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Menú móvil */}
            {menuAbierto && (
                <div className="md:hidden bg-slate-900/98 backdrop-blur-md border-t border-slate-800 px-4 py-4 space-y-1">
                    {!esAdmin && navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => scrollASeccion(e, link.href)}
                            className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-sm font-medium"
                        >
                            {link.label}
                        </a>
                    ))}
                    {session ? (
                        <>
                            <Link to="/admin" onClick={() => setMenuAbierto(false)} className="flex items-center gap-2 px-4 py-3 text-indigo-300 hover:bg-slate-800 rounded-lg text-sm font-medium">
                                <Shield className="w-4 h-4" /> Admin
                            </Link>
                            <button onClick={signOut} className="w-full text-left flex items-center gap-2 px-4 py-3 text-red-400 hover:bg-slate-800 rounded-lg text-sm font-medium">
                                <LogOut className="w-4 h-4" /> Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <Link to="/login" onClick={() => setMenuAbierto(false)} className="flex items-center gap-2 px-4 py-3 text-indigo-300 hover:bg-slate-800 rounded-lg text-sm font-medium">
                            <Shield className="w-4 h-4" /> Acceso Admin
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
}
