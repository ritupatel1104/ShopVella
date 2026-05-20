import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, Phone, MapPin, Clock, 
  Globe, Shield, ArrowUpRight, 
  Send, HelpCircle, AlertCircle
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    department: 'General Inquiry',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactStats = [
    { label: "Response", value: "24m", icon: <Clock size={18} /> },
    { label: "Resolution", value: "99%", icon: <Shield size={18} /> },
    { label: "WareHouses", value: "30+", icon: <Globe size={18} /> }
  ];

  const validateForm = () => {
    let newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) newErrors.email = "Required";
    else if (!emailRegex.test(formData.email)) newErrors.email = "Invalid";
    if (formData.message.length < 10) newErrors.message = "Too short";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        alert("Transmission Received.");
        setIsSubmitting(false);
        setFormData({ fullName: '', email: '', department: 'General Inquiry', message: '' });
      }, 1500);
    }
  };

  const openHelpCenter = () => {
    window.open("https://www.google.com/maps/search/Cyber+City+Gurugram+Support+Hub", "_blank");
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen pt-20 md:pt-28 pb-10 md:pb-20 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500/30 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER SECTION --- */}
        <div className="mb-12 md:mb-20 text-left">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-indigo-400 font-black tracking-[0.2em] md:tracking-[0.3em] uppercase text-[9px] md:text-[10px] mb-3 md:mb-4 block"
          >
            Connect With Vella
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] italic uppercase"
          >
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-400">Touch.</span>
          </motion.h1>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 md:gap-8">
          
          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8 order-2 lg:order-1">
            
            {/* STATS GRID - Responsive 3-col */}
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {contactStats.map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-3 md:p-4 rounded-2xl md:rounded-3xl text-center">
                  <div className="flex justify-center text-indigo-400 mb-1 md:mb-2">{stat.icon}</div>
                  <div className="text-lg md:text-xl font-bold">{stat.value}</div>
                  <div className="text-[8px] md:text-[10px] text-gray-500 uppercase font-black tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* PRIORITY SUPPORT - Better padding on mobile */}
            <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/10 border border-white/10 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden group">
               <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 italic">Priority Support</h3>
                  <div className="space-y-4 md:space-y-6">
                    <div className="flex items-center gap-3 md:gap-4 group/item cursor-pointer">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/10 flex items-center justify-center group-hover/item:bg-indigo-500 transition-colors">
                        <Mail size={18} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-[8px] md:text-[10px] text-gray-500 uppercase font-black">Email Us</p>
                        <p className="font-bold text-sm md:text-base truncate">support@vella.in</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 md:gap-4 group/item cursor-pointer">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/10 flex items-center justify-center group-hover/item:bg-indigo-500 transition-colors">
                        <Phone size={18} />
                      </div>
                      <div>
                        <p className="text-[8px] md:text-[10px] text-gray-500 uppercase font-black">Call Central</p>
                        <p className="font-bold text-sm md:text-base">+91 11 4000-VELLA</p>
                      </div>
                    </div>
                  </div>
               </div>
               <ArrowUpRight className="absolute top-4 right-4 md:top-6 md:right-6 text-white/20 group-hover:text-white transition-all w-8 h-8 md:w-10 md:h-10" />
            </div>

            {/* HQ LOCATIONS - Stacked on mobile */}
            <div className="bg-white/5 border border-white/5 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8">
              <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 flex items-center gap-2 italic">
                <MapPin size={18} className="text-indigo-400" /> HQ Locations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="border-l-2 border-indigo-500/30 pl-4">
                  <p className="font-bold text-gray-300 tracking-tighter uppercase italic text-xs md:text-sm">Delhi NCR (Main)</p>
                  <p className="text-gray-500 text-[11px] md:text-xs mt-1">DLF Cyber City, Tower B, Gurugram, 122002</p>
                </div>
                <div className="border-l-2 border-purple-500/30 pl-4">
                  <p className="font-bold text-gray-300 tracking-tighter uppercase italic text-xs md:text-sm">South Delhi</p>
                  <p className="text-gray-500 text-[11px] md:text-xs mt-1">Okhla Phase III, New Delhi, 110020</p>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: THE FORM --- */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-[2rem] md:rounded-[3rem] p-6 sm:p-8 md:p-12 relative overflow-hidden backdrop-blur-xl"
            >
              <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-indigo-500/10 blur-[80px] md:blur-[100px] -z-10" />
              <h2 className="text-2xl md:text-3xl font-black mb-6 md:mb-8 italic uppercase">Submit a Ticket</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-1 md:space-y-2">
                    <label className="text-[9px] md:text-[10px] uppercase font-black text-gray-500 tracking-widest ml-2">Full Name</label>
                    <input 
                      type="text" 
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      placeholder="John Doe" 
                      className={`w-full bg-white/5 border ${errors.fullName ? 'border-red-500' : 'border-white/10'} rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-sm outline-none focus:border-indigo-500 transition-all`} 
                    />
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <label className="text-[9px] md:text-[10px] uppercase font-black text-gray-500 tracking-widest ml-2">Email</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="john@vella.in" 
                      className={`w-full bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-sm outline-none focus:border-indigo-500 transition-all`} 
                    />
                  </div>
                </div>

                <div className="space-y-1 md:space-y-2">
                  <label className="text-[9px] md:text-[10px] uppercase font-black text-gray-500 tracking-widest ml-2">Department</label>
                  <select 
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-sm outline-none focus:border-indigo-500 transition-all cursor-pointer appearance-none"
                  >
                    <option>General Inquiry</option>
                    <option>Order Tracking</option>
                    <option>Technical Support</option>
                    <option>Returns & Exchanges</option>
                  </select>
                </div>

                <div className="space-y-1 md:space-y-2">
                  <label className="text-[9px] md:text-[10px] uppercase font-black text-gray-500 tracking-widest ml-2">Message</label>
                  <textarea 
                    rows="4" 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Describe your request..." 
                    className={`w-full bg-white/5 border ${errors.message ? 'border-red-500' : 'border-white/10'} rounded-2xl md:rounded-3xl px-5 md:px-6 py-3 md:py-4 text-sm outline-none focus:border-indigo-500 transition-all resize-none`}
                  ></textarea>
                </div>

                <button 
                  disabled={isSubmitting}
                  className="w-full bg-white text-black py-4 md:py-5 rounded-full font-black uppercase text-[10px] md:text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-indigo-500 hover:text-white transition-all active:scale-[0.98] disabled:opacity-50 mt-2"
                >
                  {isSubmitting ? "Sending..." : "Initialize Transmission"} <Send size={14} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* --- BOTTOM SECTION --- */}
        <div className="mt-12 md:mt-20 border-t border-white/5 pt-8 md:pt-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
              <HelpCircle className="text-gray-400" />
            </div>
            <div>
              <p className="font-bold italic text-sm md:text-base">Looking for instant answers?</p>
              <p className="text-gray-500 text-[11px] md:text-sm">Our Delhi-NCR support hub is active 24/7 for you.</p>
            </div>
          </div>
          <button 
            onClick={openHelpCenter}
            className="w-full md:w-auto px-8 py-3 md:py-4 border border-white/10 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all active:scale-95"
          >
            Visit Help Center
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;