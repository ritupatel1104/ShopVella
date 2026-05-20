import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api";
import { ArrowLeft, Zap, ShieldCheck } from "lucide-react";

export default function OrderSummary() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // 1. DATA EXTRACTION
  const isFullCart = state?.isFullCart;
  const items = isFullCart ? state.items : [{ productId: state?.product, quantity: state?.selectedQuantity || 1 }];

  // Safety check
  if (!state || (!isFullCart && !state.product)) {
    return (
      <div className="h-screen bg-[#050505] text-white flex items-center justify-center font-black uppercase tracking-[0.3em] text-[10px]">
        No order data found.
      </div>
    );
  }

  // 2. CALCULATION
  const totalAmount = items.reduce((acc, item) => {
    return acc + (item.productId?.price * item.quantity);
  }, 0);

  // const confirmOrder = async () => {
  //   try {
  //     const orderData = {
  //       items: items.map(item => ({
  //         productId: item.productId._id,
  //         quantity: item.quantity
  //       }))
  //     };

  //     const res = await api.post("/order/add", orderData);
  //     if (res.status === 200) {
  //       navigate("/checkout", { 
  //         state: { 
  //           items: items, 
  //           isFullCart: isFullCart 
  //         } 
  //       });
  //     }
  //   } catch (err) {
  //     alert(err.response?.data?.message || "Order failed. Please try again.");
  //   }
  // };

const confirmOrder = async () => {
  // 1. Safety Check: Ensure items exists and is an array
  if (!items || !Array.isArray(items) || items.length === 0) {
    alert("No items found to order.");
    return;
  }

  try {
    const orderData = {
      items: items.map(item => {
        // 2. Safety Check: Ensure productId exists before accessing _id
        const pId = item.productId?._id || item._id; 
        
        if (!pId) {
          console.error("Missing ID for item:", item);
        }

        return {
          productId: pId,
          quantity: item.quantity || 1
        };
      })
    };

    console.log("Submitting Order Data:", orderData);

    const res = await api.post("/order/add", orderData);
    
    if (res.status === 200 || res.status === 201) {
      // Use the same ID logic for the navigation state
      const actualProductId = items[0]?.productId?._id || items[0]?._id;

      navigate("/checkout", { 
        state: { 
          items: items, 
          isFullCart: isFullCart,
          passedProductId: actualProductId 
        } 
      });
    }
  } catch (err) {
    console.error("Order API Error:", err);
    alert(err.response?.data?.message || "Order failed.");
  }
};

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30 overflow-x-hidden">
      {/* Container with fluid horizontal padding */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 pt-20 md:pt-32 pb-16">
        
        {/* Header Section: Vertical on Mobile, Horizontal on Desktop */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 md:mb-14 gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter leading-none">
              {isFullCart ? "Bulk Manifest" : "Order Review"}
            </h1>
            <p className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em]">Verify Protocol</p>
          </div>
          
          <div className="flex items-center gap-2 text-indigo-400 bg-indigo-400/10 px-4 py-2 rounded-full border border-indigo-400/20 w-fit self-start sm:self-auto">
            <ShieldCheck size={14} className="flex-shrink-0" />
            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Secure Checkout</span>
          </div>
        </div>

        {/* Main Order Container */}
        <div className="bg-[#0a0a0a] border border-white/5 rounded-[1.5rem] md:rounded-[3rem] p-5 sm:p-8 md:p-12 shadow-2xl relative overflow-hidden">
          
          {/* List of Items: Responsive Grid/Flex */}
          <div className="space-y-6 md:space-y-10 border-b border-white/5 pb-8 md:pb-12 mb-8 md:mb-12">
            {items.map((item, idx) => (
              <div key={idx} className="group flex flex-col sm:flex-row gap-5 md:gap-8 items-start sm:items-center">
                
                {/* Product Image: Square on Desktop, Full Width on Mobile */}
                <div className="w-full sm:w-20 md:w-28 lg:w-32 aspect-square rounded-xl md:rounded-2xl overflow-hidden border border-white/5 bg-black flex-shrink-0">
                  <img 
                    src={item.productId?.images[0]} 
                    alt={item.productId?.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                </div>

                {/* Details Container */}
                <div className="flex flex-col md:flex-row flex-1 w-full justify-between gap-4">
                  <div className="space-y-1 max-w-sm">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-black uppercase italic tracking-tight truncate">
                      {item.productId?.name}
                    </h2>
                    <div className="flex gap-6">
                      <div className="flex flex-col">
                        <span className="text-gray-600 text-[8px] font-black uppercase tracking-[0.2em]">Quantity</span>
                        <span className="text-xs md:text-sm font-black">{item.quantity}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-gray-600 text-[8px] font-black uppercase tracking-[0.2em]">Unit Value</span>
                        <span className="text-xs md:text-sm font-black">${item.productId?.price}</span>
                      </div>
                    </div>
                  </div>

                  {/* Individual Total Price */}
                  <div className="text-left md:text-right">
                    <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Item Net</p>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-black italic tracking-tighter">
                      ${(item.productId?.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Totals & Action Section */}
          <div className="space-y-8">
            <div className="max-w-md ml-auto space-y-4">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                <span>Subtotal</span>
                <span className="text-white">${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                <span>Logistics</span>
                <span className="text-indigo-400">Complimentary</span>
              </div>
            </div>

            {/* Final Footer */}
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end pt-8 md:pt-12 border-t border-white/10 gap-8">
              <div className="text-center md:text-left w-full md:w-auto">
                <p className="text-[10px] font-black uppercase text-gray-500 tracking-[0.4em] mb-3">Grand Total Payable</p>
                <div className="flex items-baseline gap-2 justify-center md:justify-start">
                  <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white italic tracking-tighter leading-none">
                    ${totalAmount.toFixed(2)}
                  </span>
                  <span className="text-indigo-500 font-black text-[10px] uppercase">USD</span>
                </div>
              </div>

              {/* Responsive Button */}
              <button
                onClick={confirmOrder}
                className="w-full md:w-auto h-16 md:h-24 px-8 md:px-16 bg-white text-black rounded-xl md:rounded-[2rem] font-black uppercase text-[10px] md:text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-indigo-600 hover:text-white transition-all active:scale-95 shadow-2xl shadow-white/5 group"
              >
                <Zap size={18} fill="currentColor" className="group-hover:animate-pulse" /> 
                Process Payment
              </button>
            </div>
          </div>
          
          {/* Decorative Gradient Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        </div>

        {/* Responsive Back Navigation */}
        <button
          onClick={() => navigate(-1)}
          className="mt-10 md:mt-16 w-full flex items-center justify-center gap-3 text-gray-600 hover:text-indigo-400 transition-colors font-black uppercase text-[9px] tracking-[0.5em] group"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" /> 
          Return to Terminal
        </button>
      </div>
    </div>
  );
}