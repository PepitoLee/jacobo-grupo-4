import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { ArrowDownRight, Play } from 'lucide-react';
import { PrimaryButton, MaskText, MagneticButton } from '../components/UIComponents';
import { Link } from 'react-router-dom';

// --- HERO SECTION ---
const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 150]);
  const scaleImg = useTransform(scrollY, [0, 1000], [1.1, 1]);
  const opacityOverlay = useTransform(scrollY, [0, 500], [0.3, 0.8]);

  return (
    <section className="h-screen w-full relative overflow-hidden flex flex-col justify-center items-center bg-jacobo-black">
       
       {/* CINEMATIC BACKGROUND */}
       <div className="absolute inset-0 z-0">
         <motion.div style={{ scale: scaleImg }} className="w-full h-full relative">
            {/* Simulating a video with a high-quality architectural image and Ken Burns effect */}
            <img 
               src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
               alt="Jacobo Hero" 
               className="w-full h-full object-cover"
            />
            
            {/* Dark Brand Overlay */}
            <motion.div 
              style={{ opacity: opacityOverlay }}
              className="absolute inset-0 bg-jacobo-blue mix-blend-multiply" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jacobo-black via-transparent to-jacobo-black/40" />
         </motion.div>
       </div>

       {/* HERO CONTENT */}
       <div className="container mx-auto px-6 md:px-12 relative z-10 w-full h-full flex flex-col justify-center">
          
          {/* Top Label */}
          <div className="absolute top-32 left-6 md:left-12 overflow-hidden">
             <motion.div
               initial={{ y: "100%" }}
               animate={{ y: 0 }}
               transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
               className="flex items-center gap-4"
             >
                <span className="w-12 h-[1px] bg-jacobo-amber" />
                <span className="font-mono text-jacobo-amber text-xs tracking-[0.3em] uppercase">
                   Inmobiliaria Ultra-Luxury
                </span>
             </motion.div>
          </div>

          {/* Main Title - Centered & Massive */}
          <motion.div style={{ y: yText }} className="flex flex-col items-start md:items-center relative">
             {/* Huge Background Text for Depth */}
             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none mix-blend-overlay opacity-20">
                <h1 className="text-[25vw] font-display font-bold text-white leading-none tracking-tighter">
                   JACOBO
                </h1>
             </div>

             <div className="overflow-hidden">
                <motion.h1 
                  initial={{ y: "120%", rotate: 2 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                  className="text-[12vw] md:text-[8vw] leading-[0.85] font-display font-bold text-white tracking-tighter text-center"
                >
                  CONSTRUYENDO
                </motion.h1>
             </div>
             
             <div className="overflow-hidden flex items-center gap-2 md:gap-8">
                <motion.div
                   initial={{ width: 0 }}
                   animate={{ width: "10vw" }}
                   transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                   className="h-[1px] bg-jacobo-amber hidden md:block"
                />
                <motion.h1 
                  initial={{ y: "120%", rotate: 2 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                  className="text-[12vw] md:text-[8vw] leading-[0.85] font-display font-bold text-transparent text-outline tracking-tighter"
                >
                  LEGADO<span className="text-jacobo-amber">.</span>
                </motion.h1>
                <motion.div
                   initial={{ width: 0 }}
                   animate={{ width: "10vw" }}
                   transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                   className="h-[1px] bg-jacobo-amber hidden md:block"
                />
             </div>
          </motion.div>

          {/* Bottom Info & CTA */}
          <div className="absolute bottom-12 left-0 w-full px-6 md:px-12 flex flex-col md:flex-row justify-between items-end">
             <div className="max-w-md mb-8 md:mb-0">
                <MaskText delay={0.8}>
                   <p className="text-white/70 text-sm md:text-base font-light leading-relaxed">
                      Transformamos la materialidad en patrimonio. Cada estructura es un testamento de ingeniería precisa y diseño atemporal.
                   </p>
                </MaskText>
             </div>

             <div className="flex gap-4">
                <MaskText delay={1}>
                  <Link to="/proyectos">
                     <PrimaryButton className="bg-white/5 backdrop-blur-md border-white/20 hover:border-jacobo-amber">
                        Ver Portafolio
                     </PrimaryButton>
                  </Link>
                </MaskText>
             </div>
          </div>
       </div>

       {/* Floating Scroll Indicator */}
       <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 1.5, duration: 1 }}
         className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
       >
          <span className="text-[10px] font-mono text-jacobo-amber uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
             <motion.div 
               animate={{ y: ["-100%", "100%"] }}
               transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
               className="w-full h-1/2 bg-jacobo-amber"
             />
          </div>
       </motion.div>
    </section>
  );
};

// --- STACKING CARD COMPONENT ---
interface CardProps {
  i: number;
  title: string;
  subtitle: string;
  description: string;
  src: string;
  color: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

const Card: React.FC<CardProps> = ({ i, title, subtitle, description, src, color, progress, range, targetScale }) => {
  const containerRef = useRef(null);
  
  const scale = useTransform(progress, range, [1, targetScale]);
  
  return (
    <div ref={containerRef} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ 
          scale,
          zIndex: i,
          top: `calc(-5vh + ${i * 25}px)` 
        }}
        className="flex flex-col relative w-[95vw] md:w-[1200px] h-[70vh] md:h-[600px] rounded-3xl overflow-hidden origin-top shadow-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full">
           {/* Image Side */}
           <div className="relative h-full overflow-hidden order-2 md:order-1">
              <motion.div 
                className="w-full h-full"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
              >
                  <img 
                    src={src} 
                    alt={title} 
                    className="w-full h-full object-cover grayscale contrast-110"
                  />
                  <div className="absolute inset-0 bg-jacobo-blue/20 mix-blend-multiply" />
              </motion.div>
           </div>

           {/* Content Side */}
           <div className="relative h-full p-8 md:p-16 flex flex-col justify-between order-1 md:order-2" style={{ backgroundColor: color }}>
              <div className="flex justify-between items-start">
                 <span className="font-mono text-xs uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full text-white/80 backdrop-blur-md">
                    0{i + 1} . {subtitle}
                 </span>
                 <ArrowDownRight className="text-white/40" />
              </div>

              <div>
                 <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-[0.9] tracking-tight">
                    {title}
                 </h2>
                 <p className="text-white/70 text-lg font-light leading-relaxed border-t border-white/20 pt-6">
                    {description}
                 </p>
              </div>

              <div className="flex items-center gap-2 mt-8 md:mt-0">
                 <div className="h-[1px] w-full bg-white/20" />
                 <div className="w-2 h-2 bg-jacobo-amber rounded-full" />
              </div>
           </div>
        </div>
      </motion.div>
    </div>
  );
}

const StackingCards: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const cards = [
    { 
      title: "MATERIA HONESTA", 
      subtitle: "Filosofía",
      desc: "No ocultamos la estructura. Celebramos el concreto, el acero y la piedra en su estado más puro, creando una estética de fuerza innegable.", 
      src: "https://images.unsplash.com/photo-1518005020951-ecc8e1213af8?q=80&w=2070&auto=format&fit=crop",
      color: "#1E3A8A" // Jacobo Blue
    },
    { 
      title: "INGENIERÍA VIVA", 
      subtitle: "Estructura",
      desc: "Nuestros edificios no son estáticos. Respira. Se adaptan. Utilizamos sistemas pasivos de ventilación y luz para reducir la huella energética.", 
      src: "https://images.unsplash.com/photo-1505521216430-8b73b2067df0?q=80&w=2000&auto=format&fit=crop",
      color: "#172554" // Darker Blue
    },
    { 
      title: "CONTEXTO URBANO", 
      subtitle: "Integración",
      desc: "No imponemos formas. Dialogamos con la ciudad. Cada proyecto es una respuesta específica a su topografía y su historia.", 
      src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop",
      color: "#0F172A" // Jacobo Dark (Slate 900)
    },
    { 
      title: "VALOR PERPETUO", 
      subtitle: "Inversión",
      desc: "Construimos activos, no pasivos. La calidad de ejecución garantiza una plusvalía que supera al mercado año tras año.", 
      src: "https://images.unsplash.com/photo-1534237710431-e2fc698436d5?q=80&w=2070&auto=format&fit=crop",
      color: "#020617" // Jacobo Black
    }
  ];

  return (
    <section ref={containerRef} className="relative bg-jacobo-black">
       {/* Intro Title */}
       <div className="py-24 container mx-auto px-6 md:px-12">
          <h3 className="text-jacobo-amber font-mono text-sm tracking-widest uppercase mb-4">Nuestro ADN</h3>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white max-w-3xl">
             FUNDAMENTOS QUE SOSTIENEN <br />
             <span className="text-transparent text-outline">LA EXCELENCIA.</span>
          </h2>
       </div>

       {/* The Sticky Container */}
       <div className="w-full relative pb-24 px-4">
         {cards.map((card, i) => {
           const targetScale = 1 - ( (cards.length - i) * 0.05 );
           const range: [number, number] = [i * 0.25, 1]; 

           return (
             <Card 
                key={i} 
                i={i} 
                {...card} 
                progress={scrollYProgress} 
                range={range} 
                targetScale={targetScale}
             />
           );
         })}
       </div>
    </section>
  );
};

// --- VIDEO CTA ---
const VideoSection: React.FC = () => {
  return (
    <section className="h-[80vh] w-full relative flex items-center justify-center overflow-hidden bg-jacobo-blue">
       <div className="absolute inset-0 opacity-60 mix-blend-multiply">
           <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop" className="w-full h-full object-cover grayscale" alt="video-bg" />
       </div>
       <div className="relative z-10 text-center">
          <span className="text-jacobo-amber font-mono text-sm tracking-widest uppercase mb-6 block">Descubre la Experiencia</span>
          <h2 className="text-6xl md:text-8xl font-display font-bold text-white mb-12">
            EL ARTE DE <br/> HABITAR
          </h2>
          <MagneticButton className="w-32 h-32 rounded-full bg-jacobo-amber text-jacobo-black font-bold flex items-center justify-center mx-auto hover:scale-110 transition-transform duration-300">
             <span className="font-display text-lg uppercase flex items-center gap-2"><Play size={18} fill="currentColor" /> Play</span>
          </MagneticButton>
       </div>
    </section>
  )
}

const Home: React.FC = () => {
  return (
    <div className="bg-jacobo-black">
      <Hero />
      <div className="py-40 container mx-auto px-6 md:px-12 border-b border-white/5">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <MaskText>
               <h3 className="text-4xl md:text-5xl font-display leading-tight text-white">
                  DISEÑAMOS PARA <br/> 
                  <span className="text-jacobo-blue">LA ETERNIDAD.</span>
               </h3>
            </MaskText>
            <div className="pt-4">
               <MaskText delay={0.2}>
                  <p className="text-jacobo-concrete leading-relaxed font-light text-lg mb-8">
                     En un mercado saturado de tendencias efímeras, Grupo Jacobo se mantiene firme en los principios clásicos de la proporción, la luz y la materialidad honesta.
                  </p>
               </MaskText>
               <MaskText delay={0.3}>
                  <Link to="/nosotros" className="text-jacobo-amber border-b border-jacobo-amber pb-1 uppercase text-xs tracking-widest hover:text-white hover:border-white transition-colors">
                     Conoce el Estudio
                  </Link>
               </MaskText>
            </div>
         </div>
      </div>
      
      {/* Immersive Stacking Scroll */}
      <StackingCards />
      
      <VideoSection />
    </div>
  );
};

export default Home;
