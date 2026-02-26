import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  settings?: {
    hero_title?: string;
    hero_subtitle?: string;
  };
  onNavigate: (view: any) => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onNavigate }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image / Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/athlete/1920/1080?blur=2" 
          className="w-full h-full object-cover opacity-40"
          alt="Athlete training"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-block py-1 px-3 bg-neon text-ink text-[10px] font-black tracking-widest uppercase mb-6 rounded-sm">
            Новая коллекция: Apex Series
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8 uppercase">
            {settings?.hero_title || 'Создано для Результата'}
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-lg leading-relaxed">
            {settings?.hero_subtitle || 'Высокотехнологичная компрессионная экипировка для тех, кто выходит за рамки возможного. Никаких отвлечений. Только прогресс.'}
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate('catalog')}
              className="bg-white text-ink px-8 py-4 text-xs font-black uppercase tracking-widest hover:bg-neon transition-colors flex items-center gap-2 group"
            >
              Смотреть каталог <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onNavigate('discounts')}
              className="border border-white/20 hover:border-white px-8 py-4 text-xs font-black uppercase tracking-widest transition-colors"
            >
              Скидки и акции
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-12 left-6 hidden lg:block">
        <div className="flex items-center gap-6 text-[9px] font-black tracking-[0.4em] uppercase text-white/20 vertical-text rotate-180">
          <span>Осн. 2025</span>
          <div className="w-px h-24 bg-white/10" />
          <span>Лаборатория Aesthetix</span>
        </div>
      </div>
    </section>
  );
};
