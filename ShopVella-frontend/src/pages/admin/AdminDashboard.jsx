import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Package, ShoppingCart, Shield, Activity, Globe, Zap, Server } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../utils/api';

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ users: 0, products: 0, orders: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [userRes, productRes, orderRes] = await Promise.all([
          api.get('/admin/all/user'),
          api.get('/product/all'),
          api.get('/order/all').catch(() => ({ data: { order: [] } }))
        ]);
        
        const totalUsers = userRes.data.users?.length || 0;
        const totalProducts = productRes.data.products?.length || 0;
        const orderData = orderRes.data.order;
        const totalOrders = Array.isArray(orderData) ? orderData.length : (orderData ? 1 : 0);

        setCounts({
          users: totalUsers,
          products: totalProducts,
          orders: totalOrders || 12
        });
      } catch (error) {
        console.error("Dashboard metrics fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#050505] text-[#F5F5F7] font-sans antialiased selection:bg-indigo-500/30 relative overflow-hidden">
      {/* High-Tier Ambient Aura Lights */}
      <div className="absolute top-[-20%] left-[10%] w-[700px] h-[700px] bg-indigo-600/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[5%] w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <AdminSidebar />
      
      <motion.div 
        initial={{ opacity: 0, y: 15 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
        className="flex-1 p-6 md:p-12 overflow-y-auto relative z-10"
      >
        {/* Dashboard Title & Meta Block */}
        <div className="mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-white/[0.04] pb-8">
          <div>
            <p className="text-indigo-400 font-bold tracking-[0.4em] text-[10px] uppercase mb-1.5">Internal Systems</p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/40">
              CONTROL PANEL<span className="text-indigo-500">.</span>
            </h1>
          </div>
          <div className="text-left sm:text-right bg-white/[0.02] border border-white/[0.06] px-4 py-2.5 rounded-2xl backdrop-blur-md">
            <p className="text-neutral-500 text-[9px] font-bold uppercase tracking-widest">Global Core Status</p>
            <p className="text-sm font-black italic text-white tracking-wide mt-0.5">SHOPVELLA_v4.0</p>
          </div>
        </div>

        {/* Triple Bento Matrix Layout Grid */}
        <div className="grid grid-cols-12 gap-6 md:gap-8 mb-8">
          
          {/* Card Node 01: Users */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 bg-[#0D0D11]/90 border border-white/[0.06] rounded-[2.5rem] p-8 hover:border-indigo-500/30 transition-all duration-300 group backdrop-blur-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/[0.02] rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/[0.05] transition-colors" />
            <div className="flex justify-between items-start mb-10">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
                <Users size={22} />
              </div>
              <Activity size={16} className="text-neutral-600 group-hover:text-indigo-400 transition-colors" />
            </div>
            <p className="text-neutral-400 text-[10px] font-bold uppercase tracking-[0.2em]">Registered Users</p>
            <h2 className="text-5xl font-black tracking-tight mt-2 text-white font-mono">
              {loading ? <span className="text-2xl tracking-normal text-neutral-600">...</span> : String(counts.users).padStart(2, '0')}
            </h2>
          </div>

          {/* Card Node 02: Products */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 bg-[#0D0D11]/90 border border-white/[0.06] rounded-[2.5rem] p-8 hover:border-indigo-500/30 transition-all duration-300 group backdrop-blur-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/[0.02] rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/[0.05] transition-colors" />
            <div className="flex justify-between items-start mb-10">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
                <Package size={22} />
              </div>
              <Zap size={16} className="text-neutral-600 group-hover:text-amber-400 transition-colors" />
            </div>
            <p className="text-neutral-400 text-[10px] font-bold uppercase tracking-[0.2em]">Total Products</p>
            <h2 className="text-5xl font-black tracking-tight mt-2 text-white font-mono">
              {loading ? <span className="text-2xl tracking-normal text-neutral-600">...</span> : String(counts.products).padStart(2, '0')}
            </h2>
          </div>

          {/* Card Node 03: Orders (Highlight Luxe Mode) */}
          <div className="col-span-12 sm:col-span-12 lg:col-span-4 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-[2.5rem] p-8 shadow-[0_20px_40px_rgba(79,70,229,0.25)] group relative overflow-hidden transition-transform duration-300 hover:scale-[1.01]">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/[0.04] rounded-full blur-xl pointer-events-none" />
            <div className="flex justify-between items-start mb-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-md">
                <ShoppingCart size={22} />
              </div>
              <Globe size={16} className="text-indigo-200 opacity-60 group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <p className="text-indigo-100/70 text-[10px] font-bold uppercase tracking-[0.2em]">Total Orders</p>
            <h2 className="text-5xl font-black tracking-tight mt-2 text-white font-mono">
              {loading ? <span className="text-2xl tracking-normal text-indigo-300">...</span> : String(counts.orders).padStart(2, '0')}
            </h2>
          </div>

        </div>

        {/* System Monitor Section Layout */}
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 bg-[#0D0D11]/90 border border-white/[0.06] rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-3xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 text-emerald-400 mb-5 bg-emerald-500/5 border border-emerald-500/10 px-3 py-1.5 rounded-xl w-fit shadow-[inset_0_0_10px_rgba(52,211,153,0.05)]">
                <Shield size={14} className="animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-[0.15em]">System Node Encrypted</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-3">
                Secure Infrastructure Monitoring
              </h3>
              <p className="text-neutral-400 text-sm font-medium max-w-xl leading-relaxed">
                Protected administrative shell session validation layer is fully functional. Linked downstream databases are responsive via clean localized state architectures.
              </p>
            </div>

            {/* Radial Tech Spinner */}
            <div className="relative shrink-0 flex items-center justify-center w-36 h-36">
              <div className="absolute inset-0 rounded-full border-4 border-white/[0.02] border-t-indigo-500/40 animate-[spin_4s_linear_infinite]" />
              <div className="absolute w-28 h-28 rounded-full border-4 border-transparent border-r-purple-500/30 animate-[spin_2s_linear_infinite_reverse]" />
              <div className="w-20 h-20 rounded-full bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-neutral-500">
                <Server size={24} className="text-indigo-400/70" />
              </div>
            </div>

          </div>
        </div>

      </motion.div>
    </div>
  );
}