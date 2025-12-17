import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const words = ["VISIÓN", "ESTRUCTURA", "MATERIA", "LEGADO"];

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  useEffect(() => {
    if (index === words.length - 1) return;
    const timeout = setTimeout(() => {
      setIndex(index + 1);
    }, 400); // Speed of word changing
    return () => clearTimeout(timeout);
  }, [index]);

  useEffect(() => {
    // Total loading time simulation
    const timeout = setTimeout(() => {
      onComplete();
    }, 2500);
    return () => clearTimeout(timeout);
  }, [onComplete]);

  // Curve for the slide-up effect (SVG path)
  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height}  L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} 0 Q${dimension.width / 2} 0 0 0 L0 0`;

  const slideUp = {
    initial: {
      top: 0
    },
    exit: {
      top: "-100vh",
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }
    }
  }

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-jacobo-blue overflow-hidden cursor-none"
    >
        {/* Background Grid/Lines Architecture Feel */}
        <div className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white" />
            <div className="absolute top-0 left-2/4 w-[1px] h-full bg-white" />
            <div className="absolute top-0 left-3/4 w-[1px] h-full bg-white" />
            <div className="absolute top-1/3 left-0 w-full h-[1px] bg-white" />
            <div className="absolute top-2/3 left-0 w-full h-[1px] bg-white" />
        </div>

        {/* Dynamic Text */}
        <div className="relative z-10 flex flex-col items-center">
            <div className="flex items-center gap-4 mb-4">
                <div className="w-2 h-2 bg-jacobo-amber rounded-full animate-pulse" />
                <span className="font-mono text-jacobo-amber text-xs tracking-widest uppercase">Cargando Experiencia</span>
            </div>
            
            <motion.p 
                key={index}
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }} 
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} 
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                className="text-6xl md:text-9xl font-display font-bold text-white tracking-tighter"
            >
                {words[index]}
            </motion.p>
        </div>

        {/* SVG Curve for organic exit feel */}
        {dimension.width > 0 && (
            <svg className="absolute top-0 w-full h-[calc(100%+300px)] pointer-events-none fill-jacobo-blue z-0 hidden">
                <motion.path 
                    variants={{
                        initial: { d: initialPath },
                        exit: { d: targetPath, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }
                    }}
                ></motion.path>
            </svg>
        )}
        
        {/* Blind Columns Exit Effect - More Architectural */}
        <div className="absolute inset-0 flex">
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    className="h-full w-1/5 bg-jacobo-black border-r border-white/5 relative"
                    initial={{ scaleY: 0, transformOrigin: "bottom" }}
                    animate={{ scaleY: 0 }}
                    exit={{ 
                        scaleY: 1, 
                        transformOrigin: "bottom",
                        transition: { duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
                    }}
                />
            ))}
        </div>
    </motion.div>
  );
};
