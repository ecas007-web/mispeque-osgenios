import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { LayoutGrid, Briefcase, User, Mail, Github, Twitter, Linkedin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const location = useLocation();
  
  const links = [
    { href: '/', label: 'Resumen', icon: LayoutGrid },
    { href: '/projects', label: 'Proyectos', icon: Briefcase },
    { href: '/about', label: 'Sobre mí', icon: User },
    { href: '/contact', label: 'Contacto', icon: Mail },
  ];

  const socials = [
    { href: '#', icon: Github, label: 'GitHub' },
    { href: '#', icon: Twitter, label: 'Twitter' },
    { href: '#', icon: Linkedin, label: 'LinkedIn' },
  ];

  return (
    <aside className={cn("flex flex-col h-full bg-zinc-900/50 border-r border-white/5 backdrop-blur-xl", className)}>
      <div className="p-6">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
            <span className="font-bold text-white">E</span>
          </div>
          <span className="font-semibold text-lg tracking-tight">Eduardo.dev</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {links.map((link) => {
          const isActive = location.pathname === link.href;
          const Icon = link.icon;
          
          return (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                isActive 
                  ? "text-white bg-white/10" 
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon size={20} className={cn("transition-colors", isActive ? "text-indigo-400" : "text-zinc-500 group-hover:text-zinc-300")} />
              <span className="font-medium">{link.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute left-0 w-1 h-6 bg-indigo-500 rounded-r-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <div className="flex justify-around">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="p-2 text-zinc-500 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
