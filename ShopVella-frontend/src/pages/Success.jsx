import { useLocation, useNavigate } from "react-router-dom";
import { Check, Zap, Calendar, Package, Globe } from "lucide-react";

export default function Success() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // 1. Logic to catch the payment method and ID
  const displayId = state?.orderId || "REF-NOT-FOUND";
  const paymentMethod = state?.paymentMethod || "online"; // Default to online if not found
  
  // 2. Determine heading based on COD vs Online
  const isCOD = paymentMethod === "cod";
  const headingTop = isCOD ? "Order" : "Payment";
  const headingBottom = "Successful";

  const getArrivalDate = () => {
    const date = new Date();
    const randomDays = Math.floor(Math.random() * 11) + 3;
    date.setDate(date.getDate() + randomDays);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-4 font-sans relative overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-8 md:p-16 text-center backdrop-blur-sm shadow-3xl">
          
          <div className="mb-10 flex justify-center">
            <div className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center animate-bounce shadow-[0_0_50px_rgba(16,185,129,0.3)]">
              <Check size={48} strokeWidth={3} />
            </div>
          </div>

          {/* DYNAMIC HEADING: Uses Order for COD and Payment for others */}
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none mb-4">
            {headingTop} <br /> {headingBottom}
          </h1>

          <div className="bg-black/60 border border-white/5 rounded-2xl p-6 mb-12 inline-block w-full max-w-sm mx-auto space-y-4 text-left">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <span className="text-[9px] font-black uppercase text-gray-500 tracking-widest">
                Product Reference
              </span>
              <button 
                onClick={() => displayId !== "REF-NOT-FOUND" && navigate(`/product/${displayId}`)}
                className={`text-sm font-mono font-bold uppercase transition-all flex items-center gap-1
                  ${displayId === "REF-NOT-FOUND" 
                    ? "text-gray-600 cursor-not-allowed" 
                    : "text-indigo-400 hover:text-white hover:underline decoration-indigo-500 underline-offset-4"
                  }`}
              >
                {displayId}
                {displayId !== "REF-NOT-FOUND" && <Zap size={10} className="animate-pulse" />}
              </button>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-black uppercase text-gray-500 tracking-widest">Estimated Arrival</span>
              <div className="flex items-center gap-2 text-white">
                <Calendar size={14} className="text-indigo-500" />
                <span className="text-sm font-mono font-bold uppercase">{getArrivalDate()}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button onClick={() => navigate("/shop")} className="bg-white text-black h-16 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] hover:bg-indigo-600 hover:text-white transition-all">
              Continue Shopping
            </button>
            <button 
              onClick={() => navigate(`/track/${displayId}`)}
              className="bg-white/5 border border-white/10 text-white h-16 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <Package size={16} /> Track Order
            </button>
          </div>

          <div className="mt-16 pt-8 border-t border-white/5 opacity-40">
             <div className="flex items-center justify-center gap-2 mb-2">
               <Globe size={14} />
               <span className="text-[8px] font-black uppercase tracking-[0.5em]">Global Fulfillment Protocol</span>
             </div>
             <p className="text-[8px] font-medium uppercase">
               Your item will be shipped within the next 2 weeks. Confirmation sent to your terminal.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}