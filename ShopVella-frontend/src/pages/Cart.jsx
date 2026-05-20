import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { Trash2, ShoppingCart, Plus, Minus, Zap, CreditCard } from "lucide-react";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchCart = useCallback(async () => {
    try {
      const res = await api.get('/cart/all');
      setCartItems(res.data.cart?.items || []);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleUpdateQuantity = async (productId, newQty) => {
    if (newQty < 1) {
      handleRemoveItem(productId); 
      return;
    }
    try {
      await api.put('/cart/update-quantity', { productId, quantity: newQty }); 
      fetchCart(); 
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      await api.delete(`/cart/product/${productId}`); 
      fetchCart();
    } catch (err) {
      console.error("Remove failed:", err);
    }
  };

  const handleIndividualBuyNow = (item) => {
    navigate("/order-summary", { 
      state: { 
        product: item.productId, 
        selectedQuantity: item.quantity 
      } 
    });
  };

  const handleFullCheckout = () => {
    navigate("/order-summary", { 
      state: { 
        items: cartItems, 
        isFullCart: true 
      } 
    });
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const price = item.productId?.price || 0;
    return acc + (price * item.quantity);
  }, 0);

  if (loading) return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center">
       <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 sm:p-6 md:p-10 pt-24 pb-20 selection:bg-indigo-500/30">
      <div className="max-w-5xl mx-auto">
        
        {/* Header - Adjusted font for mobile */}
        <h1 className="text-3xl sm:text-4xl font-black mb-8 md:mb-12 flex gap-3 sm:gap-4 items-center tracking-tighter italic uppercase">
          <ShoppingCart size={32} className="text-indigo-500" /> Your Inventory
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 md:py-24 border-2 border-dashed border-white/5 rounded-[2rem] md:rounded-[3rem] bg-white/[0.02] px-6">
            <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs">Your cart is empty</p>
            <button onClick={() => navigate("/")} className="mt-6 text-indigo-400 font-black uppercase text-[10px] tracking-widest hover:underline">Start Shopping</button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Item List */}
            {cartItems.map((item) => (
              <div key={item.productId?._id} className="group relative flex flex-col md:flex-row items-center gap-6 md:gap-8 bg-[#0a0a0a] p-6 sm:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-white/5 hover:border-white/10 transition-all duration-500">
                
                {/* Product Section */}
                <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto flex-1">
                  <div className="w-full sm:w-28 h-40 sm:h-28 rounded-2xl overflow-hidden bg-black border border-white/5 flex-shrink-0">
                    <img src={item.productId?.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.productId?.name} />
                  </div>
                  
                  <div className="text-center sm:text-left flex-1 w-full">
                    <h3 className="font-black text-xl sm:text-2xl uppercase italic tracking-tighter leading-tight">{item.productId?.name}</h3>
                    <p className="text-indigo-400 font-black mt-1 text-lg">${item.productId?.price}</p>
                    
                    {/* Quantity Controls - Centered on mobile */}
                    <div className="flex items-center gap-4 mt-4 bg-white/5 w-fit px-4 py-2 rounded-xl border border-white/5 mx-auto sm:mx-0">
                      <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity - 1)} className="text-gray-500 hover:text-white transition-colors p-1"><Minus size={16}/></button>
                      <span className="font-black text-sm w-6 text-center">{item.quantity}</span>
                      <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity + 1)} className="text-gray-500 hover:text-white transition-colors p-1"><Plus size={16}/></button>
                    </div>
                  </div>
                </div>

                {/* Pricing & Actions Section */}
                <div className="flex flex-col sm:flex-row md:flex-col items-center md:items-end gap-6 w-full md:w-auto border-t md:border-t-0 md:border-l border-white/5 pt-6 md:pt-0 md:pl-8">
                  <div className="text-center sm:text-left md:text-right flex-1 sm:flex-none">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Item Total</p>
                    <p className="text-3xl md:text-2xl lg:text-3xl font-black italic tracking-tighter">${(item.productId?.price * item.quantity).toFixed(2)}</p>
                  </div>
                  
                  <div className="flex gap-3 w-full sm:w-auto">
                    <button 
                      onClick={() => handleRemoveItem(item.productId._id)}
                      className="flex-1 sm:flex-none p-4 bg-white/5 text-gray-500 rounded-2xl hover:bg-red-500/10 hover:text-red-500 transition-all border border-white/5"
                    >
                      <Trash2 size={20} className="mx-auto" />
                    </button>
                    <button 
                      onClick={() => handleIndividualBuyNow(item)}
                      className="flex-[3] sm:flex-none px-6 py-4 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center gap-2 shadow-xl"
                    >
                      <Zap size={14} fill="currentColor" /> Buy This
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Bottom Summary Block */}
            <div className="mt-8 p-8 sm:p-12 bg-indigo-600 rounded-[2.5rem] md:rounded-[3.5rem] flex flex-col lg:flex-row justify-between items-center shadow-2xl relative overflow-hidden text-center lg:text-left">
              <div className="relative z-10 mb-8 lg:mb-0">
                <p className="text-indigo-200 uppercase tracking-[0.4em] text-[10px] font-black mb-3">Cart Aggregate Summary</p>
                <h2 className="text-5xl sm:text-6xl md:text-7xl font-black italic tracking-tighter text-white leading-none">
                  ${subtotal.toFixed(2)}
                </h2>
                <p className="text-indigo-200/60 text-[9px] sm:text-[10px] font-bold uppercase mt-4">Inclusive of all taxes and delivery</p>
              </div>
              
              <button 
                onClick={handleFullCheckout}
                className="relative z-10 w-full lg:w-auto bg-white text-black px-10 py-5 sm:px-14 sm:py-6 rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:bg-black hover:text-white transition-all transform active:scale-95 shadow-2xl flex items-center justify-center gap-3"
              >
                <CreditCard size={18} /> Proceed to Checkout
              </button>
              
              {/* Decorative Elements - Hidden or adjusted for mobile */}
              <div className="absolute -right-20 -bottom-20 w-64 h-64 sm:w-80 sm:h-80 bg-black/10 rounded-full blur-[80px] sm:blur-[100px]"></div>
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none hidden sm:block">
                 <div className="absolute top-0 left-10 w-px h-full bg-white"></div>
                 <div className="absolute top-0 left-20 w-px h-full bg-white"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}