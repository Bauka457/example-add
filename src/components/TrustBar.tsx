import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Award } from 'lucide-react';

export const TrustBar = () => {
  const items = [
    { icon: <Truck size={20} />, title: 'Глобальная доставка', desc: 'Бесплатно от 10 000 ₸' },
    { icon: <RotateCcw size={20} />, title: '30 дней на возврат', desc: 'Без лишних вопросов' },
    { icon: <ShieldCheck size={20} />, title: 'Безопасная оплата', desc: 'SSL Шифрование' },
    { icon: <Award size={20} />, title: 'Официальный дилер', desc: '100% Оригинал' },
  ];

  return (
    <div className="border-y border-white/5 py-12 bg-anthracite/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center text-center group">
            <div className="mb-4 text-white/40 group-hover:text-neon transition-colors">
              {item.icon}
            </div>
            <h4 className="text-[10px] font-black uppercase tracking-widest mb-1">{item.title}</h4>
            <p className="text-[10px] text-white/30 uppercase tracking-tighter font-bold">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
