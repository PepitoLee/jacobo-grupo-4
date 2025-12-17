import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { RoutePath } from '../types';
import { CursorContext, CustomCursor, MagneticButton } from './UIComponents';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Inicio', path: RoutePath.HOME, num: '01' },
    { name: 'Estudio', path: RoutePath.ABOUT, num: '02' },
    { name: 'Obras', path: RoutePath.PROJECTS, num: '03' },
    { name: 'Legal', path: RoutePath.LEGAL, num: '04' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center mix-blend-difference text-white pointer-events-none">
        {/* Logo - Pointer events auto to allow click */}
        <Link to="/" className="group flex flex-col pointer-events-auto">
          <div className="flex items-center gap-1">
             <span className="w-3 h-3 bg-white rounded-full group-hover:scale-150 transition-transform duration-300" />
             <span className="font-display font-bold text-xl tracking-tight leading-none">
              JACOBO
            </span>
          </div>
        </Link>

        {/* Desktop Nav - Pointer events auto */}
        <div className="hidden md:flex gap-12 pointer-events-auto bg-jacobo-black/30 backdrop-blur-sm px-8 py-3 rounded-full border border-white/5">
           {navLinks.map((link) => (
             <Link key={link.path} to={link.path} className="group relative flex flex-col items-center">
               <span className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${location.pathname === link.path ? 'text-jacobo-accent' : 'text-white/60 hover:text-white'}`}>
                 {link.name}
               </span>
               {location.pathname === link.path && (
                  <motion.div layoutId="nav-dot" className="absolute -bottom-2 w-1 h-1 bg-jacobo-accent rounded-full" />
               )}
             </Link>
           ))}
        </div>

        {/* Mobile Toggle */}
        <div className="pointer-events-auto md:hidden">
            <MagneticButton onClick={() => setIsMenuOpen(true)}>
                <div className="flex flex-col gap-1.5 p-2">
                    <span className="w-8 h-[1px] bg-white" />
                    <span className="w-8 h-[1px] bg-white" />
                </div>
            </MagneticButton>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 bg-[#0a0a0a] z-[60] flex flex-col justify-center items-center"
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-6 text-white/50 hover:text-white transition-colors"
            >
              <X size={40} strokeWidth={1} />
            </button>

            <div className="flex flex-col gap-2 text-center">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="overflow-hidden group"
                >
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="relative"
                  >
                    <span className="block text-6xl md:text-9xl font-display font-bold text-transparent text-outline group-hover:text-jacobo-accent group-hover:text-outline-none transition-all duration-500">
                      {link.name}
                    </span>
                    <span className="absolute top-1/2 left-0 w-full h-[1px] bg-jacobo-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-jacobo-dark text-white pt-40 pb-12 border-t border-white/5 relative z-10 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
         <div className="absolute w-[500px] h-[500px] bg-jacobo-accent/20 rounded-full blur-[100px] -top-20 -left-20" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24">
           <div>
              <span className="text-jacobo-accent font-mono text-sm tracking-widest mb-4 block">CONTACTO</span>
              <h2 className="text-[12vw] leading-[0.8] font-display font-bold text-white tracking-tighter hover:text-outline transition-all duration-700 cursor-none">
                JACOBO<span className="text-jacobo-accent">.</span>
              </h2>
           </div>
           
           <div className="flex gap-8 mt-12 md:mt-0">
             <MagneticButton className="w-32 h-32 border border-white/10 rounded-full flex items-center justify-center hover:bg-jacobo-accent hover:border-jacobo-accent hover:text-jacobo-black transition-all duration-500">
                <span className="text-xs font-mono uppercase tracking-widest">Email</span>
             </MagneticButton>
             <MagneticButton className="w-32 h-32 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:border-white hover:text-black transition-all duration-500">
                <span className="text-xs font-mono uppercase tracking-widest">Tel</span>
             </MagneticButton>
           </div>
        </div>
        
        <div className="w-full h-[1px] bg-white/10 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white/30 font-mono">
          <span>© 2024 GRUPO JACOBO INMOBILIARIA</span>
          <div className="flex gap-8 mt-4 md:mt-0">
             <span className="hover:text-white transition-colors cursor-pointer">PRIVACIDAD</span>
             <span className="hover:text-white transition-colors cursor-pointer">TÉRMINOS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Simple state for cursor context
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'text'>('default');
  const [cursorText, setCursorText] = useState('');

  return (
    <CursorContext.Provider value={{ setCursorVariant, setCursorText }}>
      <div className="min-h-screen bg-jacobo-black text-white selection:bg-jacobo-accent selection:text-black">
        <CustomCursor />
        <div className="noise-overlay" />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        <Footer />
      </div>
    </CursorContext.Provider>
  );
};
