import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHeader, MaskText, ParallaxImage } from '../components/UIComponents';

const About: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);

  return (
    <div className="bg-jacobo-black min-h-screen pt-40 pb-20 overflow-hidden">
      
      {/* Intro */}
      <div className="container mx-auto px-6 md:px-12 mb-40">
        <SectionHeader title="ESTUDIO" subtitle="Identidad" />
        
        <div className="flex flex-col md:flex-row gap-20">
           <div className="md:w-1/2">
              <MaskText>
                <h3 className="text-3xl md:text-5xl font-display leading-tight text-white mb-8">
                  NO SE TRATA DE OCUPAR ESPACIO, SINO DE <span className="text-jacobo-accent">ELEV ARLO.</span>
                </h3>
              </MaskText>
           </div>
           <div className="md:w-1/2 md:pt-12">
              <MaskText delay={0.2}>
                <p className="text-white/60 leading-relaxed font-light text-lg">
                  Grupo Jacobo es una firma de arquitectura y desarrollo inmobiliario que opera en la intersección del arte, la ingeniería y la inversión. 
                  Desde 2005, hemos cultivado un lenguaje visual que prioriza la honestidad de los materiales: concreto crudo, acero negro, madera endémica.
                </p>
              </MaskText>
           </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="container mx-auto px-6 md:px-12 mb-40">
         <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Image - Sticky feel */}
            <div className="md:col-span-5 relative">
               <ParallaxImage src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop" aspectRatio="aspect-[4/5]" />
               <motion.div style={{ rotate }} className="absolute -top-12 -left-12 w-24 h-24 border border-jacobo-accent/50 hidden md:block" />
            </div>

            <div className="md:col-span-1" />

            {/* Right Content - Staggered */}
            <div className="md:col-span-6 space-y-24 pt-20">
               <div className="relative pl-8 border-l border-white/10">
                  <span className="absolute -left-3 top-0 w-6 h-6 bg-jacobo-black border border-white/20 rounded-full flex items-center justify-center text-[10px] text-jacobo-accent">01</span>
                  <h4 className="text-2xl font-display font-bold mb-4">RIGOR MATEMÁTICO</h4>
                  <p className="text-white/50 text-sm">Cada plano es auditado por tres niveles de ingeniería para asegurar no solo la viabilidad, sino la perfección geométrica.</p>
               </div>
               
               <div className="relative pl-8 border-l border-white/10">
                  <span className="absolute -left-3 top-0 w-6 h-6 bg-jacobo-black border border-white/20 rounded-full flex items-center justify-center text-[10px] text-jacobo-accent">02</span>
                  <h4 className="text-2xl font-display font-bold mb-4">LUJO SILENCIOSO</h4>
                  <p className="text-white/50 text-sm">Evitamos la ostentación. Nuestro lujo reside en la altura de los techos, la calidad del aire y la privacidad acústica.</p>
               </div>

               {/* Smaller inserted image */}
               <div className="w-3/4 ml-auto">
                  <ParallaxImage src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2831&auto=format&fit=crop" aspectRatio="aspect-square" />
               </div>
            </div>
         </div>
      </div>

      {/* Big Numbers Scroll */}
      <div className="py-20 bg-jacobo-charcoal border-y border-white/5 overflow-hidden relative">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
         <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-12 md:gap-0">
             {[
               { num: "19", label: "Años" },
               { num: "45", label: "Obras" },
               { num: "03", label: "Paises" }
             ].map((stat, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.2, duration: 0.8 }}
                 className="group"
               >
                  <span className="block text-[15vw] md:text-[10vw] font-display font-bold leading-none text-transparent text-outline group-hover:text-jacobo-accent transition-colors duration-500">
                    {stat.num}
                  </span>
                  <span className="block text-sm font-mono tracking-widest uppercase text-white/50 mt-4">{stat.label}</span>
               </motion.div>
             ))}
         </div>
      </div>
    </div>
  );
};

export default About;
