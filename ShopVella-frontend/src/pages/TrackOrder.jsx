import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Package, Truck, CheckCircle2, MapPin, 
  ArrowLeft, Clock, ShieldCheck, Globe 
} from "lucide-react";

export default function TrackOrder() {
  const { id } = useParams(); // To get ID from URL: /track/:id
  const { state } = useLocation();
  const navigate = useNavigate();

  // Use ID from URL or fall back to state passed from Success page
  const trackingId = id || state?.orderId || "SV-7749-X92";

  const steps = [
    { title: "Order Confirmed", date: "May 04, 2026", desc: "Your order has been authorized and processed.", status: "complete" },
    { title: "Quality Inspection", date: "May 05, 2026", desc: "Item is undergoing global quality standards check.", status: "current" },
    { title: "In Transit", date: "Pending", desc: "Order will be handed to our global courier partner.", status: "upcoming" },
    { title: "Delivered", date: "Pending", desc: "Arrival at your designated logistics terminal.", status: "upcoming" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 pt-32 selection:bg-indigo-500">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <button 
              onClick={() => navigate(-1)} 
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-all mb-6"
            >
              <ArrowLeft size={14} /> Back to Terminal
            </button>
            <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none">
              Track <br /> Shipment
            </h1>
          </div>
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 backdrop-blur-md">
            <p className="text-[9px] font-black uppercase text-gray-500 tracking-widest mb-1">Tracking Reference</p>
            <p className="text-xl font-mono font-bold text-indigo-400">{trackingId}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Progress Timeline */}
          <div className="lg:col-span-8 space-y-12 relative">
            {/* Vertical Line */}
            <div className="absolute left-[27px] top-2 bottom-2 w-[2px] bg-white/5"></div>

            {steps.map((step, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={idx} 
                className="relative pl-16 group"
              >
                {/* Step Indicator Icon */}
                <div className={`absolute left-0 top-0 w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 z-10 
                  ${step.status === 'complete' ? 'bg-emerald-500 border-emerald-400 text-white shadow-[0_0_30px_rgba(16,185,129,0.2)]' : 
                    step.status === 'current' ? 'bg-indigo-600 border-indigo-400 text-white animate-pulse' : 
                    'bg-[#0a0a0a] border-white/10 text-gray-700'}`}
                >
                  {step.status === 'complete' ? <CheckCircle2 size={24} /> : <Package size={24} />}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className={`text-xl font-black uppercase italic ${step.status === 'upcoming' ? 'text-gray-700' : 'text-white'}`}>
                      {step.title}
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-gray-600 bg-white/5 px-2 py-1 rounded">
                      {step.date}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 max-w-md leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Side: Shipping Details Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-6">
              <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 space-y-8">
             

                <div className="pt-8 border-t border-white/5">
                  <div className="flex items-center gap-2 text-indigo-500 mb-4">
                    <Truck size={18} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Courier Partner</span>
                  </div>
                  <p className="text-sm font-bold text-gray-300 italic">Global Logistics X-Press</p>
                  <p className="text-[10px] text-gray-600 font-mono mt-1 underline underline-offset-4 cursor-pointer hover:text-white transition-all">
                    View Courier Waybill
                  </p>
                </div>

                <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-4 flex items-start gap-4">
                  <ShieldCheck className="text-indigo-400 shrink-0" size={20} />
                  <p className="text-[10px] text-indigo-300 font-medium leading-relaxed">
                    This shipment is protected by Shopvella Global Insurance.
                  </p>
                </div>
              </div>

              {/* Support/Footer info */}
              <div className="px-6 flex items-center justify-between opacity-30 group cursor-pointer hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-2">
                  <Globe size={14} />
                  <span className="text-[8px] font-black uppercase tracking-[0.3em]">Support Terminal</span>
                </div>
                <Clock size={14} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}