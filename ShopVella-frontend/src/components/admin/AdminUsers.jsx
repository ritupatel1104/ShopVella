import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, UserX, ShieldCheck, Mail, ShieldAlert } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../utils/api';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/all/user');
      setUsers(res.data.users || []);
    } catch (err) {
      console.error("Error loading user records:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleRevoke = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await api.delete(`/admin/user/${id}`);
        fetchUsers();
      } catch (err) {
        alert(err.response?.data?.message || "Revoke authorization failed");
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-[#050505] text-[#F5F5F7] font-sans antialiased selection:bg-indigo-500/30 relative overflow-hidden">
      {/* Premium Cyber Ambient Glow Effects */}
      <div className="absolute top-[-10%] right-[15%] w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[15%] left-[10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      <AdminSidebar />
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
        className="flex-1 p-6 md:p-12 overflow-y-auto relative z-10"
      >
        {/* Modern Minimalist Header */}
        <div className="mb-12">
          <p className="text-indigo-400 font-bold tracking-[0.4em] text-[10px] uppercase mb-1.5">Accounts Security</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/40">
            SECURITY USERS<span className="text-indigo-500">.</span>
          </h1>
        </div>

        {/* Master Bento Layout Table */}
        <div className="bg-[#0D0D11]/90 border border-white/[0.06] rounded-[2rem] backdrop-blur-3xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
          
          <div className="p-6 md:p-8 border-b border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-b from-white/[0.02] to-transparent">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.15)]">
                <Users size={20} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">Registered Members</h3>
                <p className="text-xs text-neutral-400 mt-0.5">Global system authentication index</p>
              </div>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest bg-white/[0.03] border border-white/[0.08] px-4 py-2 rounded-xl text-neutral-300">
              Active Leases: <span className="text-indigo-400 font-mono text-sm ml-1 font-bold">{String(users.length).padStart(2, '0')}</span>
            </div>
          </div>

          {/* Core Grid Matrix Area */}
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-28 gap-3">
                <div className="w-7 h-7 border-[3px] border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-neutral-500 font-bold tracking-widest uppercase text-[9px]">Fetching Security Node...</p>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-20 text-neutral-500 font-medium text-sm">
                No verified accounts found inside current node context.
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/[0.01] text-[10px] uppercase tracking-[0.2em] text-neutral-400 border-b border-white/[0.06]">
                  <tr>
                    <th className="px-8 py-5 font-bold">Profile Identity</th>
                    <th className="px-8 py-5 font-bold">Security Authorization</th>
                    <th className="px-8 py-5 text-center font-bold">System Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04] text-neutral-200">
                  {users.map((user, idx) => (
                    <tr key={user._id || idx} className="hover:bg-white/[0.02] transition-all duration-200 group">
                      
                      {/* 1. COMPREHENSIVE IDENTITY DATA CARD */}
                      <td className="px-8 py-5.5">
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-bold text-white tracking-wide truncate max-w-[280px]">
                            {user.username || "Anonymous Identity"}
                          </span>
                          <span className="text-xs text-neutral-400 font-medium flex items-center gap-1.5 mt-1">
                            <Mail size={12} className="text-neutral-600" />
                            {user.email}
                          </span>
                          <span className="text-[9px] font-mono text-neutral-600 tracking-wider mt-1.5 uppercase">
                            UID: {user._id ? user._id.toUpperCase() : `GEN-NODE-${idx}`}
                          </span>
                        </div>
                      </td>

                      {/* 2. SECURITY SYSTEM ROLE STYLING */}
                      <td className="px-8 py-5.5">
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl border transition-all duration-300 ${
                          user.role === 'admin' 
                            ? 'text-indigo-400 bg-indigo-500/5 border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.06)]' 
                            : 'text-neutral-400 bg-white/[0.02] border-white/[0.06]'
                        }`}>
                          <span className={`w-1 h-1 rounded-full ${user.role === 'admin' ? 'bg-indigo-400' : 'bg-neutral-500'}`} />
                          {user.role || 'user'}
                        </span>
                      </td>

                      {/* 3. CONDITIONAL ACCESS ACTION PANEL */}
                      <td className="px-8 py-5.5 text-center">
                        {user.role !== 'admin' ? (
                          <button 
                            onClick={() => handleRevoke(user._id)} 
                            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-red-400/80 hover:text-red-400 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 hover:border-red-500/30 px-3 py-2 rounded-xl transition-all duration-200 cursor-pointer active:scale-95"
                          >
                            <UserX size={13} />
                            <span>Revoke Access</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs text-neutral-600 font-bold uppercase tracking-widest select-none bg-neutral-900/50 border border-white/[0.02] px-3 py-2 rounded-xl">
                            <ShieldCheck size={13} className="text-indigo-500/40" />
                            <span className="opacity-40">System Root</span>
                          </span>
                        )}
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