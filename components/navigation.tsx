import React, { useState } from 'react';
import { Home, FileText, ShoppingBag, LayoutGrid, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Navigation = () => {
  const [activeItem, setActiveItem] = useState('home');

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'blog', label: 'Blog', icon: FileText },
    { id: 'shop', label: 'Shop', icon: ShoppingBag },
    { id: 'more', label: 'More', icon: LayoutGrid },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-black px-2 py-2">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveItem(item.id)}
                className="flex flex-col items-center justify-center gap-1 min-w-[64px] py-0.5 transition-all duration-300 relative"
              >
                <div className="relative flex items-center justify-center w-9 h-9">
                  {isActive && (
                    <motion.div
                      className="absolute bg-blue-500 rounded-full"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      style={{ 
                        width: '36px', 
                        height: '36px',
                      }}
                    />
                  )}
                  <Icon
                    size={20}
                    className={`relative z-10 transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-gray-500'
                    }`}
                  />
                </div>
                <span
                  className={`text-[11px] font-medium transition-colors duration-300 ${
                    isActive ? 'text-blue-500' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;