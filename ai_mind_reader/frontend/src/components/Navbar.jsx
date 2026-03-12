import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Camera, Info } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const links = [
    { path: '/', label: 'Home', icon: Brain },
    { path: '/detect', label: 'Detection', icon: Camera },
    { path: '/about', label: 'About', icon: Info },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 mt-4 px-6 py-4 flex items-center justify-between rounded-full border border-white/10">
      <Link to="/" className="flex items-center gap-2 group">
        <Brain className="w-8 h-8 text-[var(--color-neon-cyan)] group-hover:text-[var(--color-neon-purple)] transition-colors duration-300" />
        <span className="font-display font-bold text-xl tracking-wider text-gradient">MindReader</span>
      </Link>

      <ul className="flex items-center gap-6">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = link.icon;
          return (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`relative flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{link.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-purple)] rounded-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;
