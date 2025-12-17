import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader, MaskText } from '../components/UIComponents';
import { FileText, Download, ShieldCheck, ChevronDown } from 'lucide-react';

const documents = [
  {
    category: "Corporativo",
    items: [
      { id: "c1", title: "Acta Constitutiva", size: "1.2 MB" },
      { id: "c2", title: "Compliance Fiscal 2024", size: "0.8 MB" }
    ]
  },
  {
    category: "Privacidad",
    items: [
      { id: "p1", title: "Aviso de Privacidad", size: "2.5 MB" },
      { id: "p2", title: "Términos de Uso", size: "1.0 MB" },
    ]
  },
  {
    category: "Técnico",
    items: [
      { id: "t1", title: "Certificación LEED Gold", size: "5.4 MB" },
      { id: "t2", title: "Seguridad Estructural", size: "3.2 MB" }
    ]
  }
];

const AccordionItem: React.FC<{ 
  category: string; 
  items: { id: string; title: string; size: string }[];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}> = ({ category, items, isOpen, onToggle, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.1 }}
      className="border-b border-white/10 relative overflow-hidden"
    >
      {/* Scanner Line Effect */}
      {isOpen && (
        <motion.div 
          layoutId="scanner"
          className="absolute left-0 top-0 w-1 h-full bg-jacobo-accent z-20"
        />
      )}

      <button 
        onClick={onToggle}
        className="w-full py-10 flex items-center justify-between group text-left px-6 hover:bg-white/5 transition-colors"
      >
        <span className={`text-3xl font-display font-medium transition-colors ${isOpen ? 'text-jacobo-accent' : 'text-white'}`}>
          {category}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          className={`transition-colors ${isOpen ? 'text-jacobo-accent' : 'text-white/50'}`}
        >
          <ChevronDown />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-jacobo-charcoal/50"
          >
            <div className="py-8 px-6 space-y-4">
              {items.map((doc, i) => (
                <motion.div 
                  key={doc.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-4 border border-white/5 hover:border-jacobo-accent/50 transition-colors group/doc cursor-pointer bg-jacobo-black"
                >
                  <div className="flex items-center gap-4">
                    <FileText size={20} className="text-white/40 group-hover/doc:text-white" />
                    <div>
                      <h5 className="text-white font-bold text-sm tracking-wide">{doc.title}</h5>
                      <span className="text-[10px] font-mono text-white/40 uppercase">{doc.size}</span>
                    </div>
                  </div>
                  <Download size={18} className="text-white/40 group-hover/doc:text-jacobo-accent transition-colors" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Legal: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-40 pb-20 min-h-screen bg-jacobo-black">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeader title="LEGAL" subtitle="Transparencia" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-8">
             <MaskText>
                <p className="text-xl text-white/60 font-light mb-16 leading-relaxed">
                  Acceda a nuestra documentación corporativa y certificaciones en tiempo real. 
                  La integridad es la base de nuestra estructura.
                </p>
            </MaskText>
            
            <div className="relative border-t border-white/10">
               {documents.map((doc, idx) => (
                 <AccordionItem 
                    key={idx}
                    index={idx}
                    category={doc.category}
                    items={doc.items}
                    isOpen={openIndex === idx}
                    onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
                 />
               ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
             <div className="bg-jacobo-dark border border-white/5 p-8 sticky top-40 backdrop-blur-sm">
               <ShieldCheck className="w-10 h-10 text-jacobo-accent mb-6" />
               <h4 className="text-lg font-display font-bold text-white mb-2">Compliance 100%</h4>
               <p className="text-white/50 text-xs mb-6 leading-relaxed">
                 Todos los proyectos cumplen estrictamente con la normativa ACI 318 y regulaciones locales de la SEDUVI.
               </p>
               <div className="w-full bg-white/10 h-1 mt-4">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-jacobo-accent"
                  />
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legal;
