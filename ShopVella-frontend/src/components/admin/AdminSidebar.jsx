import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Box, ScrollText, Users, LogOut, Menu, X } from 'lucide-react';

export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const navItems = [
    { to: "/admin", label: "Overview", icon: <LayoutDashboard size={18} />, end: true },
    { to: "/admin/products", label: "Manage Products", icon: <Box size={18} /> },
    { to: "/admin/orders", label: "Orders", icon: <ScrollText size={18} /> },
    { to: "/admin/users", label: "Users List", icon: <Users size={18} /> },
  ];

  // Sidebar link style helper
  const getLinkClass = (isActive) =>
    `flex items-center gap-4 p-4 rounded-xl font-bold text-sm tracking-wide transition-all relative z-10 ${
      isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
    }`;

  // Content for inside the sidebar to keep code DRY
  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* Brand/Logo Section */}
        <h2 className="text-xl font-black text-white mb-10 px-4 tracking-widest italic border-b border-white/[0.06] pb-5 flex items-center justify-between">
          <span>SHOPVELLA<span className="text-indigo-500">_</span></span>
          {/* Close button for mobile inside drawer */}
          <button onClick={() => setIsOpen(false)} className="md:hidden text-neutral-400 hover:text-white cursor-pointer">
            <X size={20} />
          </button>
        </h2>

        {/* Navigation Grid */}
        <nav className="space-y-1.5 relative">
          {navItems.map((item) => (
            <NavLink 
              key={item.to} 
              to={item.to} 
              end={item.end}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => getLinkClass(isActive)}
            >
              {({ isActive }) => (
                <>
                  <span className={`transition-transform duration-200 ${isActive ? 'scale-110 text-indigo-400' : 'text-neutral-500 group-hover:text-neutral-300'}`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                  
                  {/* Premium Magic Glow Indicator Pill */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-indigo-600/5 border-l-2 border-indigo-500 rounded-xl -z-10 shadow-[inset_0_0_15px_rgba(99,102,241,0.1)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      
      {/* Footer / System Control */}
      <button 
        onClick={logout} 
        className="group flex items-center gap-4 w-full text-left p-4 text-red-500/60 hover:text-red-400 hover:bg-red-500/5 border border-transparent hover:border-red-500/10 rounded-xl transition-all text-sm font-bold tracking-wide cursor-pointer mt-auto"
      >
        <LogOut size={18} className="text-red-500/40 group-hover:text-red-400 group-hover:rotate-12 transition-transform" />
        <span>Logout System</span>
      </button>
    </div>
  );

  return (
    <>
      {/* 1. TOP MOBILE HEADER BAR (Only visible on small viewports) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-[#09090C]/90 border-b border-white/[0.06] backdrop-blur-md z-40 flex items-center justify-between px-6 select-none">
        <h2 className="text-lg font-black text-white tracking-widest italic">
          SHOPVELLA<span className="text-indigo-500">_</span>
        </h2>
        <button 
          onClick={() => setIsOpen(true)} 
          className="p-2 bg-white/[0.03] border border-white/[0.08] text-white rounded-xl hover:bg-white/[0.08] active:scale-95 transition-all cursor-pointer"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Spacing for layout alignment so content won't clip under mobile header */}
      <div className="md:hidden h-16 w-full block shrink-0" />

      {/* 2. PERSISTENT SIDEBAR DESKTOP MATRIX */}
      <div className="hidden md:block w-64 bg-[#07070A] border-r border-white/[0.05] min-h-screen p-6 flex flex-col justify-between select-none shrink-0 sticky top-0">
        {/* Subtle Ambient Background Laser Line */}
        <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-indigo-500/0 via-indigo-500/20 to-indigo-500/0" />
        <SidebarContent />
      </div>

      {/* 3. MOBILE INTERACTIVE SLIDEOUT DRAWER PANELS */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Layer Mask Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 md:hidden"
            />

            {/* Sidebar Content Slide Wrapper */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed top-0 bottom-0 left-0 w-72 bg-[#09090C] border-r border-white/[0.08] z-50 p-6 md:hidden shadow-[25px_0_50px_-15px_rgba(0,0,0,0.5)]"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}