import React, { useRef, useState, useEffect, useContext, createContext } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate, MotionValue } from 'framer-motion';

// --- CURSOR CONTEXT ---
interface CursorContextType {
  setCursorVariant: (variant: 'default' | 'hover' | 'text') => void;
  setCursorText: (text: string) => void;
}
export const CursorContext = createContext<CursorContextType>({ 
  setCursorVariant: () => {}, 
  setCursorText: () => {} 
});

export const CustomCursor: React.FC = () => {
  const { setCursorVariant } = useContext(CursorContext); 
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-jacobo-amber/60 z-[9999] pointer-events-none mix-blend-difference"
        style={{ x: cursorXSpring, y: cursorYSpring }}
      />
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-jacobo-amber rounded-full z-[9999] pointer-events-none"
        style={{ 
          x: useSpring(cursorX, { damping: 30, stiffness: 1000 }), 
          y: useSpring(cursorY, { damping: 30, stiffness: 1000 }),
          translateX: 12,
          translateY: 12
        }}
      />
    </>
  );
};

// --- MAGNETIC BUTTON ---
export const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ children, className = "", onClick }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { damping: 15, stiffness: 150 });
  const ySpring = useSpring(y, { damping: 15, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.3); // Strength
    y.set(middleY * 0.3);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{ x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      onClick={onClick}
      className={`relative group ${className}`}
    >
      {children}
    </motion.button>
  );
};

// --- REVEAL TEXT (MASK) ---
export const MaskText: React.FC<{
  children: string | React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = "", delay = 0 }) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "110%", rotateZ: 3 }}
        whileInView={{ y: 0, rotateZ: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, delay, ease: [0.33, 1, 0.68, 1] }} 
      >
        {children}
      </motion.div>
    </div>
  );
};

// --- STAGGERED SPLIT TEXT ---
export const SplitText: React.FC<{
  children: string;
  className?: string;
  delay?: number;
}> = ({ children, className = "", delay = 0 }) => {
  const words = children.split(" ");
  return (
    <div className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <div key={i} className="overflow-hidden mr-[0.25em] pb-2">
          <motion.span
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: delay + i * 0.03,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </div>
      ))}
    </div>
  );
};

// --- PRIMARY BUTTON ---
export const PrimaryButton: React.FC<{ 
  children: React.ReactNode; 
  onClick?: () => void;
  className?: string;
}> = ({ children, onClick, className = "" }) => {
  return (
    <MagneticButton
      onClick={onClick}
      className={`px-8 py-4 border border-white/20 text-white font-display uppercase tracking-[0.2em] text-xs md:text-sm overflow-hidden transition-colors duration-300 hover:border-jacobo-amber ${className}`}
    >
      <div className="absolute inset-0 bg-jacobo-amber translate-y-[101%] transition-transform duration-300 ease-out group-hover:translate-y-0" />
      <span className="relative z-10 mix-blend-difference group-hover:mix-blend-normal group-hover:text-jacobo-black transition-colors">{children}</span>
    </MagneticButton>
  );
};

// --- SECTION HEADER ---
export const SectionHeader: React.FC<{
  title: string;
  subtitle: string;
  className?: string;
}> = ({ title, subtitle, className = "" }) => {
  return (
    <div className={`mb-24 relative ${className}`}>
       <div className="flex flex-col gap-4">
          <MaskText delay={0.1}>
            <div className="flex items-center gap-4">
               <span className="w-2 h-2 bg-jacobo-amber rounded-full" />
               <span className="text-jacobo-amber font-mono text-xs uppercase tracking-[0.3em]">
                {subtitle}
              </span>
            </div>
          </MaskText>
          <div className="overflow-hidden">
            <MaskText delay={0.2}>
              <h2 className="text-5xl md:text-8xl font-display font-medium text-white uppercase leading-[0.9]">
                {title}
              </h2>
            </MaskText>
          </div>
       </div>
    </div>
  );
};

// --- PARALLAX IMAGE ---
export const ParallaxImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}> = ({ src, alt, className = "", aspectRatio = "aspect-[3/4]" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className={`overflow-hidden relative group ${aspectRatio} ${className}`}>
      <div className="absolute inset-0 z-10 bg-jacobo-blue/20 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500" />
      <motion.div style={{ scale, y }} className="w-full h-full absolute inset-0">
        <img src={src} alt={alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </motion.div>
    </div>
  );
};
