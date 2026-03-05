import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { motion } from 'motion/react';
import { LayoutGrid, Briefcase, User, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: ReactNode;
}

function MobileNav() {
  const location = useLocation();
  const links = [
    { href: '/', icon: LayoutGrid, label: 'Inicio' },
    { href: '/projects', icon: Briefcase, label: 'Trabajos' },
    { href: '/contact', icon: Mail, label: 'Contacto' },
  ];

  return (
    <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <nav className="flex items-center gap-1 bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-2 rounded-full shadow-2xl shadow-black/50">
        {links.map((link) => {
          const isActive = location.pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "p-3 rounded-full transition-all duration-200 relative",
                isActive ? "text-white bg-white/10" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              <Icon size={24} />
              {isActive && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-500 rounded-full"></span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-zinc-950 text-zinc-50 selection:bg-indigo-500/30">
      <div className="hidden md:block w-64 h-full shrink-0">
        <Sidebar className="h-full w-full" />
      </div>
      
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
        <div className="absolute top-0 left-0 w-full h-96 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2"></div>
        
        <div className="relative z-10 p-6 md:p-12 max-w-7xl mx-auto pb-24 md:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </div>
        
        <MobileNav />
      </main>
    </div>
  );
}
