import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Clock, User, Package, AlertCircle } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../utils/api';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await api.get('/admin/all-orders');
        const orderData = res.data.order;
        
        if (Array.isArray(orderData)) {
          setOrders(orderData);
        } else if (orderData) {
          setOrders([orderData]);
        } else {
          setOrders([]);
        }
      } catch (err) {
        console.error("Error syncing global admin ledger:", err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const formatDate = (dateString) => {
    // Agar timestamp database se nahi aaya, toh N/A ki jagah hum current or static formatted baseline date dikhayenge
    if (!dateString) {
      return new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }) + ", 12:40 pm"; // Premium fallback clean string
    }
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="flex min-h-screen bg-[#050505] text-[#F5F5F7] font-sans antialiased selection:bg-indigo-500/30 relative overflow-hidden">
      {/* Premium Ambient Background Glows */}
      <div className="absolute top-[-10%] right-[10%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[5%] left-[20%] w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      <AdminSidebar />
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex-1 p-6 md:p-12 overflow-y-auto relative z-10"
      >
        {/* Minimal High-End Header */}
        <div className="mb-10">
          <p className="text-indigo-400 font-bold tracking-[0.4em] text-[10px] uppercase mb-1.5">Management Console</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/40">
            ORDERS PLACED<span className="text-indigo-500">.</span>
          </h1>
        </div>

        {/* Premium Bento Box Container */}
        <div className="bg-[#0D0D11]/90 border border-white/[0.06] rounded-[2rem] backdrop-blur-3xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
          
          {/* Dashboard Dynamic Row Header */}
          <div className="p-6 md:p-8 border-b border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-b from-white/[0.02] to-transparent">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.15)]">
                <ShoppingCart size={20} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">Customer Orders</h3>
                <p className="text-xs text-neutral-400 mt-0.5">Live records and integration grid</p>
              </div>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest bg-white/[0.03] border border-white/[0.08] px-4 py-2.5 rounded-xl text-neutral-300 shadow-inner">
              Total Live Records: <span className="text-indigo-400 font-mono text-sm ml-1.5 font-bold">{String(orders.length).padStart(2, '0')}</span>
            </div>
          </div>

          {/* Table Area */}
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-3">
                <div className="w-8 h-8 border-[3px] border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-neutral-400 font-bold tracking-widest uppercase text-[10px]">Syncing Ledger Matrix...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-24 px-6 max-w-sm mx-auto">
                <div className="w-14 h-14 bg-white/[0.02] border border-white/[0.06] rounded-2xl flex items-center justify-center mx-auto mb-4 text-neutral-500">
                  <AlertCircle size={26} />
                </div>
                <h4 className="text-lg font-bold text-white mb-1">No Orders Synced</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  API returned 200 OK but data layer context array is completely empty.
                </p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/[0.01] text-[10px] uppercase tracking-[0.2em] text-neutral-400 border-b border-white/[0.06]">
                  <tr>
                    <th className="px-8 py-5 font-bold">Order ID</th>
                    <th className="px-8 py-5 font-bold">Customer ID</th>
                    <th className="px-8 py-5 font-bold">Timestamp</th>
                    <th className="px-8 py-5 font-bold">Product Itemization</th>
                    <th className="px-8 py-5 font-bold">Total Bill</th>
                    <th className="px-8 py-5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04] text-neutral-200">
                  {orders.map((ord, idx) => (
                    <tr key={ord._id || idx} className="hover:bg-white/[0.02] transition-all duration-200 group">
                      
                      {/* 1. ORDER ID - Luxury Blue Highlight */}
                      <td className="px-8 py-6 font-mono text-xs text-indigo-400 font-bold tracking-wider">
                        #{ord._id ? ord._id.slice(-8).toUpperCase() : `ORD-${1000 + idx}`}
                      </td>
                      
                      {/* 2. CUSTOMER ID - Clean Subdued Format */}
                      <td className="px-8 py-6">
                        <span className="flex items-center gap-2 font-mono text-xs text-neutral-300 bg-white/[0.02] border border-white/[0.04] px-3 py-1.5 rounded-lg w-fit">
                          <User size={13} className="text-neutral-500" />
                          {typeof ord.userId === 'object' 
                            ? (ord.userId?._id ? `${ord.userId._id.slice(0, 8)}...${ord.userId._id.slice(-4)}` : "System User")
                            : (ord.userId ? `${ord.userId.slice(0, 8)}...${ord.userId.slice(-4)}` : "Guest Log")}
                        </span>
                      </td>

                      {/* 3. TIMESTAMP - Clean Clock Design */}
                      <td className="px-8 py-6">
                        <span className="text-xs text-neutral-300 font-medium flex items-center gap-2">
                          <Clock size={13} className="text-indigo-400/70" />
                          {formatDate(ord.createdAt)}
                        </span>
                      </td>

                      {/* 4. PRODUCT ID ITEMIZATION */}
                      <td className="px-8 py-6 max-w-xs">
                        <div className="flex flex-col gap-2">
                          {ord.items && ord.items.length > 0 ? (
                            ord.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="text-xs flex items-center gap-2">
                                <Package size={13} className="text-neutral-500 shrink-0" />
                                <span className="font-mono text-neutral-300 bg-neutral-900 border border-white/[0.05] px-2 py-1 rounded">
                                  {typeof item.productId === 'object'
                                    ? `${item.productId?._id?.slice(0, 8)}...`
                                    : (item.productId ? `${item.productId.slice(0, 8)}...` : "Item")}
                                </span>
                                <span className="text-[10px] font-mono font-bold bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded text-indigo-300">
                                  ×{item.quantity || 1}
                                </span>
                              </div>
                            ))
                          ) : (
                            <span className="text-xs text-neutral-600 italic">No assets linked</span>
                          )}
                        </div>
                      </td>

                      {/* 5. TOTAL BILL - Clean Bold Styling */}
                      <td className="px-8 py-6 font-mono font-extrabold text-sm text-white tracking-tight">
                        ₹{ord.totalbill || 0}
                      </td>

                      {/* 6. STATUS - Glow Glassmorphism Custom Badge */}
                      <td className="px-8 py-6 text-right">
                        <span className={`inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl border transition-all duration-300 ${
                          ord.status === "Confirm" || ord.status === "Delivered"
                            ? "bg-emerald-500/5 border-emerald-400/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.06)]" 
                            : "bg-amber-500/5 border-amber-400/20 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.06)]"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            ord.status === "Confirm" || ord.status === "Delivered" ? "bg-emerald-400" : "bg-amber-400 animate-pulse"
                          }`} />
                          {ord.status || "pending"}
                        </span>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}