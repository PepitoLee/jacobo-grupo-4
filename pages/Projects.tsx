import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../components/UIComponents';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

const projectsList: Project[] = [
  {
    id: "1",
    title: "VÉRTICE 90",
    location: "CDMX",
    year: "2023",
    description: "Monolito de concreto",
    tags: ["Residencial"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "2",
    title: "HORIZONTE",
    location: "Monterrey",
    year: "2022",
    description: "Oficinas AAA",
    tags: ["Corporativo"],
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "3",
    title: "CASA OCULTA",
    location: "Valle de Bravo",
    year: "2024",
    description: "Villa de descanso",
    tags: ["Privado"],
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1984&auto=format&fit=crop"
  },
  {
    id: "4",
    title: "EL SANTUARIO",
    location: "Tulum",
    year: "2023",
    description: "Eco-Resort",
    tags: ["Hospitality"],
    image: "https://images.unsplash.com/photo-1510627489930-0c1b0dc58e85?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: "5",
    title: "TORRE NEGRA",
    location: "Guadalajara",
    year: "2021",
    description: "Uso Mixto",
    tags: ["Urbano"],
    image: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=2010&auto=format&fit=crop"
  }
];

const ProjectRow: React.FC<{ 
  project: Project; 
  onHover: (img: string | null) => void;
  index: number;
}> = ({ project, onHover, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      onMouseEnter={() => onHover(project.image)}
      onMouseLeave={() => onHover(null)}
      className="group relative flex flex-col md:flex-row md:items-center justify-between py-16 border-t border-white/10 cursor-pointer transition-colors"
    >
      {/* Background Hover Effect */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500 -z-10" />

      <div className="flex items-baseline gap-8 md:gap-16 relative z-10">
        <span className="text-xs font-mono text-jacobo-accent/50 group-hover:text-jacobo-accent transition-colors">0{index + 1}</span>
        <h3 className="text-4xl md:text-7xl font-display font-medium text-white/80 group-hover:text-white group-hover:translate-x-4 transition-all duration-500">
          {project.title}
        </h3>
      </div>
      
      <div className="flex items-center gap-8 md:gap-16 mt-4 md:mt-0 relative z-10 opacity-50 group-hover:opacity-100 transition-opacity">
        <div className="hidden md:block text-right">
           <p className="text-sm text-white">{project.location}</p>
           <p className="text-xs text-jacobo-accent uppercase tracking-widest">{project.tags[0]}</p>
        </div>
        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-jacobo-accent group-hover:border-jacobo-accent group-hover:text-jacobo-black transition-all duration-300 transform group-hover:rotate-45">
           <ArrowUpRight size={20} />
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (cursorRef.current && activeImage) {
      const { clientX, clientY } = e;
      // Image lags slightly behind cursor for fluid feel
      const x = clientX - 200; 
      const y = clientY - 150;
      
      cursorRef.current.animate({
        transform: `translate(${x}px, ${y}px)`
      }, { duration: 1000, fill: "forwards", easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
    }
  };

  return (
    <div className="min-h-screen bg-jacobo-black pt-40 pb-20 relative overflow-hidden" onMouseMove={handleMouseMove}>
      
      {/* Floating Image Preview Container */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-[400px] h-[300px] z-0 pointer-events-none hidden md:block"
      >
        <AnimatePresence>
          {activeImage && (
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: -5 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotate: 5 }}
              transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
              className="w-full h-full overflow-hidden"
            >
               <img src={activeImage} alt="Preview" className="w-full h-full object-cover grayscale contrast-125" />
               {/* Overlay for aesthetic */}
               <div className="absolute inset-0 bg-jacobo-accent/10 mix-blend-overlay" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeader title="OBRAS" subtitle="Catálogo Selecto" />
        
        <div className="mt-20 border-b border-white/10">
          {projectsList.map((project, index) => (
             <ProjectRow key={project.id} project={project} onHover={setActiveImage} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
