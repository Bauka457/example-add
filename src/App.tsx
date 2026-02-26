/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCard } from './components/ProductCard';
import { TrustBar } from './components/TrustBar';
import { Cart } from './components/Cart';
import { Login } from './components/Login';
import { AdminDashboard } from './components/AdminDashboard';
import { ProductModal } from './components/ProductModal';
import { PRODUCTS, BLOG_POSTS, Product, BlogPost } from './constants';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Twitter, Youtube, Facebook, ArrowRight } from 'lucide-react';

type View = 'home' | 'login' | 'admin' | 'catalog' | 'discounts' | 'news';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [role, setRole] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const [products, setProducts] = useState<Product[]>([]);
  const [news, setNews] = useState<BlogPost[]>([]);
  const [settings, setSettings] = useState<any>({});

  // Check auth on mount
  useEffect(() => {
    const auth = localStorage.getItem('aesthetix_auth');
    const role = localStorage.getItem('aesthetix_role');
    if (auth === 'true') {
      setIsAuthorized(true);
      setRole(role);
      if (role === 'admin') {
        setView('admin');
      }
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, newsRes, settingsRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/news'),
        fetch('/api/settings')
      ]);
      
      const prodData = await prodRes.json();
      const newsData = await newsRes.json();
      const settingsData = await settingsRes.json();
      
      setProducts(prodData);
      setNews(newsData);
      setSettings(settingsData);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    }
  };

  const handleLogin = (role: string) => {
    setIsAuthorized(true);
    setRole(role);
    localStorage.setItem('aesthetix_auth', 'true');
    localStorage.setItem('aesthetix_role', role);
    if (role === 'admin') {
      setView('admin');
    } else {
      setView('home');
    }
  };

  const handleLogout = () => {
    setIsAuthorized(false);
    setRole(null);
    localStorage.removeItem('aesthetix_auth');
    localStorage.removeItem('aesthetix_role');
    setView('home');
  };

  const deleteProduct = async (id: string | number) => {
    console.log('App: deleteProduct called with ID:', id);
    try {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to delete product');
      }
      
      console.log('App: Product deleted successfully on server, updating local state');
      setProducts(prev => prev.filter(p => {
        const match = p.id === id || String(p.id) === String(id);
        return !match;
      }));
      return true;
    } catch (err) {
      console.error('App: Error deleting product:', err);
      return false;
    }
  };

  const deleteNews = async (id: string | number) => {
    console.log('App: deleteNews called with ID:', id);
    try {
      const response = await fetch(`/api/news/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to delete news');
      }
      
      console.log('App: News deleted successfully on server, updating local state');
      setNews(prev => prev.filter(n => {
        const match = n.id === id || String(n.id) === String(id);
        return !match;
      }));
      return true;
    } catch (err) {
      console.error('App: Error deleting news:', err);
      return false;
    }
  };

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== id));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.description || '').toLowerCase().includes(searchQuery.toLowerCase())
  ).filter(p => p.status !== 'hidden');

  const discountProducts = filteredProducts.filter(p => p.old_price && p.old_price > p.price);

  const renderContent = () => {
    if (view === 'login') {
      return <Login onLogin={handleLogin} onBack={() => setView('home')} />;
    }

    if (view === 'admin') {
      if (!isAuthorized) {
        return <Login onLogin={handleLogin} onBack={() => setView('home')} />;
      }
      return (
        <AdminDashboard 
          onLogout={handleLogout} 
          onRefresh={fetchData} 
          onDeleteProduct={deleteProduct}
          onDeleteNews={deleteNews}
          onNavigate={setView}
          products={products}
          news={news}
        />
      );
    }

    if (view === 'home') {
      return (
        <>
          <Hero settings={settings} onNavigate={setView} />
          
          <TrustBar />

          <CategoryGrid onNavigate={(v) => setView(v)} />

          {/* Featured Products */}
          <section id="trending" className="py-12 md:py-24 px-6 max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-8 md:mb-12">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">
                В Тренде <br /> <span className="text-neon">Сейчас</span>
              </h2>
              <button 
                onClick={() => setView('catalog')}
                className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:text-neon transition-colors group"
              >
                Весь каталог <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-12">
              {filteredProducts.slice(0, 6).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                  onClick={() => setSelectedProduct(product)}
                />
              ))}
            </div>
          </section>

          {/* Brand Story / Mission */}
          <section className="py-24 bg-anthracite/20 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-square lg:aspect-[4/5] overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/gym/1000/1200" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  alt="Aesthetix Lab"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 border-[20px] border-ink/50 pointer-events-none" />
              </div>
              <div>
                <span className="text-neon text-[10px] font-black tracking-[0.4em] uppercase mb-6 block">Философия Бренда</span>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8 leading-[0.85]">
                  Эстетика <br /> Встречает <br /> <span className="text-stroke-white">Производительность</span>
                </h2>
                <p className="text-white/60 text-lg mb-10 leading-relaxed">
                  Мы верим, что одежда — это не просто ткань. Это инструмент, который меняет ваше восприятие себя. 
                  В Лаборатории Aesthetix мы объединяем передовые текстильные технологии с агрессивным дизайном, 
                  чтобы вы могли сосредоточиться только на одном — на своем результате.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-3xl font-black mb-1 tracking-tighter">100%</p>
                    <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Компрессия</p>
                  </div>
                  <div>
                    <p className="text-3xl font-black mb-1 tracking-tighter">0%</p>
                    <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Отвлечений</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Latest News */}
          <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">
                Aesthetix <br /> <span className="text-neon">Lab News</span>
              </h2>
              <button 
                onClick={() => setView('news')}
                className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:text-neon transition-colors group"
              >
                Все новости <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {news.slice(0, 2).map((post) => (
                <motion.div 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                  onClick={() => setView('news')}
                >
                  <div className="aspect-video overflow-hidden mb-6 relative">
                    <img 
                      src={post.image} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      alt={post.title}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-ink px-3 py-1 text-[8px] font-black tracking-widest uppercase">
                      {post.date}
                    </div>
                  </div>
                  <h3 className="text-2xl font-black tracking-tighter uppercase mb-3 group-hover:text-neon transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-white/40 text-sm line-clamp-2 uppercase font-bold tracking-tight">
                    {post.excerpt}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        </>
      );
    }

    if (view === 'catalog') {
      return (
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="mb-16">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-4">Каталог</h1>
            <p className="text-white/40 uppercase font-bold tracking-widest text-xs">
              Найдено {filteredProducts.length} товаров
            </p>
          </div>
          
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-white/20 text-2xl font-black uppercase">Ничего не найдено</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-6 text-neon text-xs font-black uppercase tracking-widest hover:underline"
              >
                Сбросить поиск
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                  onClick={() => setSelectedProduct(product)}
                />
              ))}
            </div>
          )}
        </section>
      );
    }

    if (view === 'discounts') {
      return (
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="mb-16">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-4 text-red-500">Sale</h1>
            <p className="text-white/40 uppercase font-bold tracking-widest text-xs">
              Лучшие предложения сезона
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {discountProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </section>
      );
    }

    if (view === 'news') {
      return (
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="mb-16">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-4">Новости</h1>
            <p className="text-white/40 uppercase font-bold tracking-widest text-xs">
              Лаборатория Aesthetix: Исследования и релизы
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {news.map((post) => (
              <div key={post.id} className="group">
                <div className="aspect-video overflow-hidden mb-8 relative">
                  <img 
                    src={post.image} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    alt={post.title}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6 bg-ink px-4 py-2 text-xs font-black tracking-widest uppercase">
                    {post.date}
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-4 group-hover:text-neon transition-colors">
                  {post.title}
                </h2>
                <div className="text-white/60 text-lg leading-relaxed mb-8 uppercase font-medium tracking-tight">
                  {post.excerpt}
                </div>
                <button className="text-xs font-black uppercase tracking-[0.3em] flex items-center gap-2 hover:text-neon transition-colors group/btn">
                  Читать полностью <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </section>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {view !== 'admin' && (
        <Navbar 
          cartCount={cartItems.length} 
          onOpenCart={() => setIsCartOpen(true)} 
          onNavigate={(v: View) => setView(v)}
          onSearch={setSearchQuery}
          isAuthorized={isAuthorized}
          role={role}
        />
      )}
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      {view !== 'admin' && (
        <footer className="bg-ink border-t border-white/5 py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
              <div className="col-span-1 lg:col-span-2">
                <div className="text-3xl font-black tracking-tighter mb-8">
                  <span className="text-neon">AESTHETIX</span> PERFORMANCE
                </div>
                <p className="text-white/40 text-sm max-w-sm mb-8 uppercase font-bold tracking-tight">
                  Мы создаем экипировку для атлетов нового поколения. Технологии, эстетика и бескомпромиссная производительность в каждой детали.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-neon hover:text-ink transition-all"><Instagram size={18} /></a>
                  <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-neon hover:text-ink transition-all"><Twitter size={18} /></a>
                  <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-neon hover:text-ink transition-all"><Youtube size={18} /></a>
                  <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-neon hover:text-ink transition-all"><Facebook size={18} /></a>
                </div>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 text-white">Категории</h4>
                <ul className="space-y-4 text-xs font-bold text-white/40 uppercase tracking-widest">
                  <li><button onClick={() => setView('catalog')} className="hover:text-neon transition-colors">Мужское</button></li>
                  <li><button onClick={() => setView('catalog')} className="hover:text-neon transition-colors">Женское</button></li>
                  <li><button onClick={() => setView('catalog')} className="hover:text-neon transition-colors">Аксессуары</button></li>
                  <li><button onClick={() => setView('catalog')} className="hover:text-neon transition-colors">Новинки</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 text-white">Поддержка</h4>
                <ul className="space-y-4 text-xs font-bold text-white/40 uppercase tracking-widest">
                  <li><a href="#" className="hover:text-neon transition-colors">Помощь</a></li>
                  <li><a href="#" className="hover:text-neon transition-colors">Доставка</a></li>
                  <li><a href="#" className="hover:text-neon transition-colors">Возврат</a></li>
                  <li><a href="#" className="hover:text-neon transition-colors">Контакты</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 text-white">Аккаунт</h4>
                <ul className="space-y-4 text-xs font-bold text-white/40 uppercase tracking-widest">
                  <li>
                    {isAuthorized ? (
                      <div className="flex flex-col gap-4">
                        <button 
                          onClick={() => {
                            const role = localStorage.getItem('aesthetix_role');
                            if (role === 'admin') setView('admin');
                          }} 
                          className="hover:text-neon transition-colors text-left"
                        >
                          {localStorage.getItem('aesthetix_role') === 'admin' ? 'Панель управления' : 'Личный кабинет'}
                        </button>
                        <button 
                          onClick={handleLogout}
                          className="text-red-500 hover:text-white transition-colors text-left"
                        >
                          Выйти
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setView('login')} 
                        className="hover:text-neon transition-colors"
                      >
                        Вход / Регистрация
                      </button>
                    )}
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
              <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
                © 2025 AESTHETIX PERFORMANCE. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
              </p>
              <div className="flex gap-8 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
                <a href="#" className="hover:text-white transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      )}

      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={addToCart} 
      />

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
    </div>
  );
}
