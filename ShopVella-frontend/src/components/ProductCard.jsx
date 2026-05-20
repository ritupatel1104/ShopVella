import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Star, ArrowRight, ChevronLeft } from 'lucide-react';

const ProductCard = ({ product }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent body scroll when the modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleClose = (e) => {
    if (e) e.stopPropagation();
    setIsOpen(false);
  };

  return (
    <div className="relative flex items-center justify-center p-2 sm:p-4">
      {/* Background Dimmer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[110]"
          />
        )}
      </AnimatePresence>

      <motion.div
        layout
        onClick={() => !isOpen && setIsOpen(true)}
        className={`relative bg-[#0a0a0a] border border-white/10 overflow-hidden cursor-pointer
          ${isOpen 
            ? 'fixed inset-4 sm:inset-10 md:inset-20 lg:inset-32 z-[120] rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 lg:p-16 flex flex-col md:flex-row gap-6 md:gap-12 shadow-2xl overflow-y-auto md:overflow-hidden' 
            : 'w-full max-w-[18rem] sm:max-w-[20rem] rounded-[2rem] p-4 hover:border-indigo-500/50 transition-colors'
          }`}
        transition={{ type: 'spring', stiffness: 350, damping: 35 }}
      >
        {/* Navigation Buttons */}
        {isOpen && (
          <div className="absolute top-4 left-4 right-4 sm:top-8 sm:left-8 sm:right-8 flex justify-between items-center z-[130]">
            <button 
              onClick={handleClose}
              className="flex items-center gap-2 px-3 py-1.5 sm:px-5 sm:py-2.5 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-[10px] sm:text-xs font-black uppercase tracking-widest border border-white/10 text-white"
            >
              <ChevronLeft size={16} /> <span className="hidden sm:inline">Go Back</span>
            </button>
            <button 
              onClick={handleClose}
              className="p-2 sm:p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors border border-white/10 text-white"
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Product Image Section */}
        <motion.div 
            layout 
            className={`relative overflow-hidden rounded-2xl bg-white/[0.02] flex-shrink-0 ${
                isOpen 
                ? 'w-full md:w-1/2 aspect-square mt-14 md:mt-0 lg:h-full' 
                : 'w-full aspect-[4/5] mb-4'
            }`}
        >
          <motion.img 
            layout
            src={product.images?.[0]} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Product Details Section */}
        <motion.div 
          layout 
          className={`flex flex-col h-full ${isOpen ? 'md:w-1/2 justify-center py-4 md:py-0' : ''}`}
        >
          <motion.span layout className="text-indigo-500 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] mb-2">
            {product.brand || "Premium Selection"}
          </motion.span>
          
          <motion.h2 layout className={`font-black tracking-tighter leading-none text-white ${
            isOpen 
            ? 'text-4xl sm:text-5xl lg:text-7xl mb-6 uppercase italic' 
            : 'text-xl mb-3 uppercase'
          }`}>
            {product.name}
          </motion.h2>

          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6 lg:space-y-8"
            >
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">${product.price}</span>
                <div className="flex items-center gap-1.5 text-yellow-500 bg-yellow-500/10 px-3 py-1 rounded-full">
                  <Star size={14} fill="currentColor" />
                  <span className="text-[10px] font-black uppercase tracking-wider">4.9 / 5.0</span>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed text-sm sm:text-base lg:text-lg max-w-xl">
                {product.description || "Crafted with precision engineering and high-grade materials. Experience the peak of modern functionality and luxury design."}
              </p>

              <div className="pt-4">
                <button className="w-full sm:w-auto px-10 bg-white text-black py-4 lg:py-6 rounded-2xl font-black uppercase text-xs lg:text-sm tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-indigo-600 hover:text-white transition-all active:scale-95 shadow-xl">
                  <ShoppingBag size={20} /> Add to Cart
                </button>
              </div>
            </motion.div>
          )}

          {!isOpen && (
            <motion.div layout className="flex justify-between items-center mt-auto">
              <span className="text-2xl font-black text-white">${product.price}</span>
              <div className="p-2 sm:p-3 bg-white text-black rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <ArrowRight size={18} />
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProductCard;