import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Globe, ShieldCheck, Layers, Zap, Truck, Box,
  ArrowRight, MousePointer2 
} from 'lucide-react';
import ChatDrawer from '../components/ChatDrawer'; 

const About = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  // Animations disabled on small screens to prevent layout shifting
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const stats = [
    { label: "Active Users", val: "1.2k+" },
    { label: "Countries", val: "15+" },
    { label: "Categories", val: "5+" },
    { label: "Resolution Rate", val: "95%" },
  ];

  const features = [
    {
      title: "Infinite Catalog",
      desc: "From high-performance tech to bespoke fashion, we bridge the gap between every category of modern living.",
      icon: <Layers className="text-indigo-400" size={24} />,
      color: "border-indigo-500/20"
    },
    {
      title: "Global Logistics",
      desc: "Our proprietary fulfillment network ensures that whether it's a micro-chip or a winter coat, it arrives in record time.",
      icon: <Truck className="text-purple-400" size={24} />,
      color: "border-purple-500/20"
    },
    {
      title: "Certified Quality",
      desc: "Every category has a dedicated expert panel. If it’s on Vella, it has passed our 48-point quality inspection.",
      icon: <ShieldCheck className="text-pink-400" size={24} />,
      color: "border-pink-500/20"
    }
  ];

  return (
    <div className="bg-[#050505] text-white min-h-screen selection:bg-indigo-500/30 overflow-x-hidden font-sans">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-24 md:pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col xl:flex-row gap-12 lg:gap-16 items-center w-full"
        >
          <div className="z-20 text-center xl:text-left order-2 xl:order-1 w-full xl:w-1/2">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 text-indigo-400 font-black tracking-[0.2em] uppercase text-[9px] md:text-[11px] mb-6 px-4 py-2 bg-white/5 border border-white/10 rounded-full"
            >
              <Globe size={14} /> Global Distribution 
            </motion.span>
            
            {/* FLUID TYPOGRAPHY: Scales perfectly from 2.5rem (mobile) to 6rem (desktop) */}
            <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-black tracking-tighter leading-[0.9] mb-8 italic uppercase break-normal">
              Everything <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-400 to-pink-500">
                In One Vault.
              </span>
            </h1>
            
            <p className="text-gray-400 text-sm md:text-lg lg:text-xl leading-relaxed max-w-xl mx-auto xl:mx-0 border-l-0 xl:border-l-2 border-indigo-500 xl:pl-6">
              Vella unified electronics, fashion, and lifestyle tech into a single curated destination. Why go to ten stores when you can find the pinnacle of every category in one?
            </p>
          </div>

          {/* IMAGE BLOCK: Height-constrained on mobile to prevent overlapping */}
          <motion.div 
            className="relative aspect-square sm:aspect-video xl:aspect-square rounded-[2rem] md:rounded-[4rem] overflow-hidden border border-white/10 order-1 xl:order-2 w-full xl:w-1/2 max-h-[350px] md:max-h-[500px] xl:max-h-none"
          >
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
              className="object-cover w-full h-full grayscale brightness-75 hover:grayscale-0 transition-all duration-1000 scale-105" 
              alt="Logistics"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. THE NUMBERS */}
      <section className="py-12 md:py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((s, i) => (
            <div key={i} className="text-center group">
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-black italic tracking-tighter group-hover:text-indigo-400 transition-colors">{s.val}</h3>
              <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-gray-500 font-bold mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CORE FEATURES */}
      <section className="py-16 md:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className={`p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] bg-white/5 border ${f.color} transition-all duration-500 group relative overflow-hidden`}
            >
              <div className="mb-6 md:mb-8 p-3 md:p-4 bg-white/5 w-fit rounded-xl md:rounded-2xl group-hover:bg-indigo-500 transition-all duration-500 text-white">
                {f.icon}
              </div>
              <h4 className="text-xl md:text-3xl font-black mb-3 md:mb-4 tracking-tighter uppercase italic">{f.title}</h4>
              <p className="text-gray-500 leading-relaxed text-sm md:text-base">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. THE SHOPPING VISION */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2.5rem] md:rounded-[4rem] bg-[#0A0A0A] border border-white/5 p-6 md:p-12 lg:p-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10">
            <div>
              <div className="flex items-center gap-3 text-indigo-400 mb-6">
                <div className="h-px w-8 md:w-12 bg-indigo-500" />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em]">The Experience</span>
              </div>
              
              <h2 className="text-3xl md:text-6xl lg:text-7xl font-black tracking-tighter italic uppercase leading-[0.9] mb-8 md:mb-10">
                Shopping <br /> 
                <span className="text-gray-600">Reimagined.</span>
              </h2>

              <div className="space-y-6 md:space-y-10">
                <div className="group flex gap-4 md:gap-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-indigo-500/50 transition-colors">
                    <Box className="text-indigo-400" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg md:text-xl font-bold uppercase italic mb-1 tracking-tight">Curated Selection</h4>
                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-md">
                      Hand-picked by style experts and tech enthusiasts.
                    </p>
                  </div>
                </div>

                <div className="group flex gap-4 md:gap-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-purple-500/50 transition-colors">
                    <Truck className="text-purple-400" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg md:text-xl font-bold uppercase italic mb-1 tracking-tight">Priority Movement</h4>
                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-md">
                      Automated fulfillment gets your gear to you in record time.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* LIVE ORDER FLOW: Optimized for mobile widths */}
            <div className="relative w-full">
              <div className="absolute inset-0 bg-indigo-500/10 blur-3xl rounded-full" />
              <motion.div className="relative bg-white/[0.02] border border-white/10 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 backdrop-blur-xl">
                <div className="flex justify-between items-center mb-8 md:mb-10">
                  <span className="text-[8px] md:text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">Live Order Flow</span>
                  <div className="px-2 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[8px] md:text-[10px] text-indigo-400 font-bold uppercase">
                    Vella Standard
                  </div>
                </div>

                <div className="space-y-6 md:space-y-8">
                  {[
                    { label: "Vault Processing", time: "0-2 hrs", status: "complete" },
                    { label: "Quality Inspection", time: "2-4 hrs", status: "active" },
                    { label: "Global Dispatch", time: "Same Day", status: "pending" }
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-4 md:gap-6">
                      <div className={`w-2 h-2 md:w-3 md:h-3 rounded-full shrink-0 ${step.status === 'complete' ? 'bg-indigo-500' : step.status === 'active' ? 'bg-indigo-500 animate-pulse' : 'bg-white/10'}`} />
                      <div className="flex-1 border-b border-white/5 pb-2 flex justify-between items-end gap-2">
                        <span className={`text-[10px] md:text-sm font-bold uppercase italic truncate ${step.status === 'pending' ? 'text-gray-600' : 'text-white'}`}>{step.label}</span>
                        <span className="text-[8px] md:text-[10px] text-gray-500 font-mono shrink-0">{step.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 md:mt-12 p-4 md:p-6 rounded-xl md:rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-between">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-indigo-500 flex items-center justify-center">
                      <Zap size={14} className="text-white fill-current" />
                    </div>
                    <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest leading-tight">
                      Express <br /> Fulfillment
                    </p>
                  </div>
                  <span className="text-lg md:text-2xl font-black italic">FAST</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SUPPORT FOOTER */}
      <section className="py-16 md:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-24 text-center relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 md:mb-8 italic uppercase leading-none">
              Universal <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Support</span>
            </h3>
            <p className="max-w-xl mx-auto mb-8 md:mb-12 text-gray-400 text-sm md:text-xl font-medium px-4">
              Real-time human intelligence for technical queries, order tracking, and bespoke requests.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button 
                onClick={() => setIsChatOpen(true)}
                className="w-full sm:w-auto bg-white text-black px-10 py-4 md:px-12 md:py-5 rounded-full font-black uppercase text-[10px] md:text-[11px] tracking-[0.2em] hover:bg-indigo-500 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                Chat Now <ArrowRight size={16} />
              </button>
              
              <button className="w-full sm:w-auto bg-white/5 backdrop-blur-md text-white border border-white/10 px-10 py-4 md:px-12 md:py-5 rounded-full font-black uppercase text-[10px] md:text-[11px] tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                Knowledge Base <MousePointer2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ChatDrawer 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />

    </div>
  );
};

export default About;