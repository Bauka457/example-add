import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, User, Search, ChevronRight, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = ({ 
  cartCount, 
  onOpenCart, 
  onNavigate,
  onSearch,
  isAuthorized,
  role
}: { 
  cartCount: number, 
  onOpenCart: () => void, 
  onNavigate: (view: any) => void,
  onSearch: (query: string) => void,
  isAuthorized: boolean,
  role: string | null
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string, type: 'view' | 'scroll') => {
    if (type === 'view') {
      onNavigate(id);
    } else {
      onNavigate('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    setIsMobileMenuOpen(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch(e.target.value);
    onSearch(e.target.value);
    if (e.target.value) {
      onNavigate('catalog');
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-ink/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-white">
            <Menu size={24} />
          </button>
          <button onClick={() => onNavigate('home')} className="text-xl sm:text-2xl font-black tracking-tighter flex items-center gap-1">
            <span className="text-neon">AESTHETIX</span>
            <span className="hidden md:inline">PERFORMANCE</span>
          </button>
          <div className="hidden lg:flex items-center gap-8 text-[10px] font-bold tracking-[0.2em] uppercase">
            <button onClick={() => handleNavClick('catalog', 'view')} className="hover:text-neon transition-colors">Каталог</button>
            <button onClick={() => handleNavClick('discounts', 'view')} className="hover:text-red-500 transition-colors">Скидки</button>
            <button onClick={() => handleNavClick('news', 'view')} className="hover:text-neon transition-colors">Новости</button>
            <button onClick={() => handleNavClick('community', 'scroll')} className="hover:text-neon transition-colors">Сообщество</button>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className={`relative flex items-center transition-all duration-300 ${isSearchOpen ? 'w-32 sm:w-48 md:w-64' : 'w-10'}`}>
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="absolute left-2 hover:text-neon transition-colors z-10"
            >
              <Search size={20} />
            </button>
            <input 
              type="text"
              value={localSearch}
              onChange={handleSearchChange}
              placeholder="ПОИСК..."
              className={`w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-[10px] font-bold tracking-widest focus:outline-none focus:border-neon transition-all ${isSearchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            />
          </div>
          {isAuthorized && role === 'admin' ? (
            <button 
              onClick={() => onNavigate('admin')}
              className="hidden sm:flex items-center gap-2 bg-neon/10 text-neon px-3 py-1.5 rounded-sm border border-neon/20 hover:bg-neon hover:text-ink transition-all text-[10px] font-black uppercase tracking-widest"
            >
              <LayoutDashboard size={14} />
              Админ
            </button>
          ) : (
            <button 
              onClick={() => onNavigate('login')}
              className="hidden sm:block hover:text-neon transition-colors"
            >
              <User size={20} />
            </button>
          )}
          <button onClick={onOpenCart} className="relative group flex items-center gap-2">
            <ShoppingBag size={22} className="group-hover:text-neon transition-colors" />
            <span className="hidden md:inline text-[10px] font-black uppercase tracking-widest">Корзина</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-neon text-ink text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-ink z-[60] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-xl font-black tracking-tighter">AESTHETIX</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8 text-3xl font-bold uppercase tracking-tighter">
              <button onClick={() => handleNavClick('catalog', 'view')} className="flex items-center justify-between group text-left">
                Каталог <ChevronRight className="text-neon opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button onClick={() => handleNavClick('discounts', 'view')} className="flex items-center justify-between group text-left text-red-500">
                Скидки <ChevronRight className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button onClick={() => handleNavClick('news', 'view')} className="flex items-center justify-between group text-left">
                Новости <ChevronRight className="text-neon opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button onClick={() => handleNavClick('community', 'scroll')} className="flex items-center justify-between group text-left">
                Сообщество <ChevronRight className="text-neon opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              {isAuthorized && role === 'admin' && (
                <button onClick={() => handleNavClick('admin', 'view')} className="flex items-center justify-between group text-left text-neon">
                  Админ Панель <ChevronRight className="text-neon opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              )}
            </div>
            <div className="mt-auto pt-8 border-t border-white/10 flex flex-col gap-4 text-sm font-medium text-white/60">
              <button onClick={() => { onNavigate('login'); setIsMobileMenuOpen(false); }} className="text-left">Личный кабинет</button>
              <a href="#">Поддержка</a>
              <a href="#">Магазины</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
