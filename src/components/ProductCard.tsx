import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../constants';
import { ShoppingCart, Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onClick?: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true }}
      onClick={() => onClick?.(product)}
      className="group relative cursor-pointer"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-anthracite mb-2 md:mb-4">
        {product.image ? (
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/10 text-[10px] uppercase font-black">Нет фото</div>
        )}
        
        {/* Badges */}
        <div className="absolute top-2 left-2 md:top-4 md:left-4 flex flex-col gap-1 md:gap-2">
          {product.isNew && (
            <span className="bg-neon text-ink text-[8px] md:text-[9px] font-black px-1.5 py-0.5 md:px-2 md:py-1 uppercase tracking-tighter">Новинка</span>
          )}
          {product.isLimited && (
            <span className="bg-white text-ink text-[8px] md:text-[9px] font-black px-1.5 py-0.5 md:px-2 md:py-1 uppercase tracking-tighter">Лимитировано</span>
          )}
        </div>

        {/* Quick Add Button - visible on mobile, hover on desktop */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="absolute bottom-2 right-2 md:bottom-4 md:right-4 bg-white text-ink p-2 md:p-3 rounded-full opacity-100 md:opacity-0 md:translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-neon z-10 shadow-lg"
        >
          <Plus size={16} className="md:w-5 md:h-5" />
        </button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start gap-1">
        <div className="min-w-0">
          <p className="text-[8px] md:text-[10px] font-bold text-white/40 uppercase tracking-widest mb-0.5 md:mb-1">{product.category}</p>
          <h3 className="text-[11px] md:text-sm font-bold tracking-tight group-hover:text-neon transition-colors uppercase truncate">{product.name}</h3>
        </div>
        <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 sm:gap-0">
          {product.old_price && product.old_price > product.price && (
            <span className="text-[9px] md:text-[10px] text-white/40 line-through font-bold tracking-tighter">
              {product.old_price} ₸
            </span>
          )}
          <p className={`text-[11px] md:text-sm font-black ${product.old_price && product.old_price > product.price ? 'text-red-500' : ''}`}>
            {product.price} ₸
          </p>
        </div>
      </div>
    </motion.div>
  );
};
