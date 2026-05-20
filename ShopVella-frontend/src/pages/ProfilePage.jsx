import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, LogOut, Edit3, ShieldCheck, Loader2, ShieldAlert, ShoppingBag, MapPin, Settings, Package } from "lucide-react";

export default function Profile() {
  const [data, setData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [isUnauthorized, setIsUnauthorized] = useState(false);
  const [activeTab, setActiveTab] = useState("overview"); 
  const navigate = useNavigate();

  // 1. Fetch User Profile Data
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setIsUnauthorized(true);
      return;
    }

    const FetchData = async () => {
      try {
        let response = await axios.get(`${import.meta.env.VITE_BASE_URL}/user/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setData(response?.data?.user);
      } catch (error) {
        console.log(error.response);
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          setIsUnauthorized(true);
        }
      }
    };

    FetchData();
  }, []);

  // 2. Fetch Order History (Runs immediately on page load so initial count is accurate)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const FetchOrders = async () => {
      try {
        setLoadingOrders(true);
        let response = await axios.get(`${import.meta.env.VITE_BASE_URL}/order/all`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        
        setOrders(response?.data?.order || []);
      } catch (error) {
        console.log("Error fetching orders:", error.response);
      } finally {
        setLoadingOrders(false);
      }
    };

    FetchOrders();
  }, []); // Empty dependency array taaki ye mount hote hi background me chal jaye

  const logout = async () => {
    try {
      await axios.get(`${import.meta.env.VITE_BASE_URL}/user/logout`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
    } catch (error) {
      console.log(error.response);
    } finally {
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  // --- UI FOR UNAUTHORIZED ACCESS ---
  if (isUnauthorized) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.06)_0%,transparent_70%)]" />
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center p-12 border border-red-500/15 bg-black/40 backdrop-blur-3xl rounded-[2.5rem] max-w-md relative z-10 shadow-[0_0_50px_rgba(239,68,68,0.05)]"
        >
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-500 border border-red-500/20">
            <ShieldAlert size={30} />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white mb-2">UNAUTHORIZED</h2>
          <p className="text-white/40 text-sm font-medium mb-8 leading-relaxed">Please authenticate into your user credential module to inspect profile matrix records.</p>
          <button 
            onClick={() => navigate("/login")}
            className="w-full bg-red-600 text-white font-black text-xs uppercase tracking-widest py-4 rounded-xl hover:bg-red-700 transition-all active:scale-[0.98] cursor-pointer"
          >
            Go to Login
          </button>
        </motion.div>
      </div>
    );
  }

  // --- LOADING STATE ---
  if (!data) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-4 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.05)_0%,transparent_60%)]" />
        <Loader2 className="text-indigo-500 animate-spin" size={36} />
        <div className="text-white/30 font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">Decrypting Profiles</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden py-16 px-4 md:px-8 selection:bg-indigo-500/30">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f08_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Top Header Label */}
        <div className="mb-10">
          <p className="text-indigo-500 font-black tracking-[0.4em] text-[10px] uppercase mb-1">Customer Workspace</p>
          <h1 className="text-4xl font-black tracking-tighter">MY ACCOUNT<span className="text-indigo-500">.</span></h1>
        </div>

        {/* Main Bento Layout Grid */}
        <div className="grid grid-cols-12 gap-8">
          
          {/* Left Column: Side Controls */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            
            {/* User Profile Overview Mini Badge */}
            <div className="bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-transparent blur-2xl rounded-full" />
              
              <div className="flex items-center gap-5 mb-6 relative z-10">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-pink-600 p-[1px]">
                    <div className="w-full h-full bg-[#0A0A0A] rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                      {data?.username ? data.username.charAt(0).toUpperCase() : "U"}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 p-1 rounded-lg border-2 border-[#0A0A0A]">
                    <ShieldCheck size={10} className="text-black stroke-[3]" />
                  </div>
                </div>

                <div className="overflow-hidden">
                  <h3 className="font-black text-lg tracking-tight truncate">Welcome, {data?.username || "Guest"}</h3>
                  <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest flex items-center gap-1 mt-0.5">
                    Premium Member
                  </p>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 flex justify-around text-center">
                <button onClick={() => setActiveTab("orders")} className="focus:outline-none hover:opacity-80 transition-opacity">
                  <p className="text-[9px] uppercase text-white/30 font-black tracking-wider">Orders</p>
                  {/* Initial load par bhi ab orders.length sahi count show karega */}
                  <p className="text-lg font-black text-white mt-0.5">{orders.length > 0 ? String(orders.length).padStart(2, '0') : "00"}</p>
                </button>
                <div className="border-r border-white/5" />
                <div>
                  <p className="text-[9px] uppercase text-white/30 font-black tracking-wider">Coins</p>
                  <p className="text-lg font-black text-indigo-400 mt-0.5">450</p>
                </div>
              </div>
            </div>

            {/* Shopping App Interactive Menu System */}
            <div className="bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-4 flex flex-col gap-1">
              <button 
                onClick={() => setActiveTab("overview")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all text-left cursor-pointer ${
                  activeTab === "overview" 
                    ? "bg-white/[0.02] border border-white/5 text-indigo-400 font-black" 
                    : "text-white/40 hover:text-white/80"
                }`}
              >
                <User size={16} /> Account Overview
              </button>
              
              <button 
                onClick={() => setActiveTab("orders")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all text-left cursor-pointer ${
                  activeTab === "orders" 
                    ? "bg-white/[0.02] border border-white/5 text-indigo-400 font-black" 
                    : "text-white/40 hover:text-white/80"
                }`}
              >
                <ShoppingBag size={16} /> Order History
              </button>

              <button 
                onClick={() => setActiveTab("addresses")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all text-left cursor-pointer ${
                  activeTab === "addresses" 
                    ? "bg-white/[0.02] border border-white/5 text-indigo-400 font-black" 
                    : "text-white/40 hover:text-white/80"
                }`}
              >
                <MapPin size={16} /> Shipping Address
              </button>
            </div>

          </div>

          {/* Right Column: Dynamic Viewport Content Panel switcher */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            
            <div className="bg-[#0A0A0A] border border-white/5 rounded-[3rem] p-8 md:p-10 relative overflow-hidden min-h-[460px] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                
                {/* CASE 1: ACCOUNT OVERVIEW TAB */}
                {activeTab === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col h-full justify-between flex-1"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
                        <div className="flex items-center gap-3">
                          <Settings size={18} className="text-indigo-500" />
                          <h3 className="text-lg font-bold tracking-tight">Personal Information</h3>
                        </div>
                        <button
                          onClick={() => navigate("/editprofile")}
                          className="bg-white/5 hover:bg-indigo-600 border border-white/5 text-white/80 hover:text-white px-4 py-2.5 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest flex items-center gap-2 cursor-pointer active:scale-95"
                        >
                          <Edit3 size={12} /> Edit Profile
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 flex items-center justify-between group hover:border-white/10 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/5 rounded-xl text-white/40 group-hover:text-indigo-400 transition-colors">
                              <User size={18} />
                            </div>
                            <div>
                              <p className="text-[9px] uppercase text-white/30 font-black tracking-widest mb-0.5">Username</p>
                              <p className="text-sm font-bold tracking-wide text-white">{data?.username || "N/A"}</p>
                            </div>
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg text-white/30">Public</span>
                        </div>

                        <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 flex items-center justify-between group hover:border-white/10 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/5 rounded-xl text-white/40 group-hover:text-indigo-400 transition-colors">
                              <Mail size={18} />
                            </div>
                            <div>
                              <p className="text-[9px] uppercase text-white/30 font-black tracking-widest mb-0.5">Registered Email</p>
                              <p className="text-sm font-bold tracking-wide text-white/80">{data?.email || "N/A"}</p>
                            </div>
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-emerald-400">Verified</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex items-center gap-3 text-xs text-white/40">
                      <ShieldCheck size={16} className="text-indigo-400 shrink-0" />
                      <span>Your privacy is encrypted. To modify anything, hit the edit profile dashboard control action.</span>
                    </div>
                  </motion.div>
                )}

                {/* CASE 2: ORDER HISTORY TAB */}
                {activeTab === "orders" && (
                  <motion.div
                    key="orders"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6 flex-1"
                  >
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                      <ShoppingBag size={18} className="text-indigo-500" />
                      <h3 className="text-lg font-bold tracking-tight">Recent Orders</h3>
                    </div>

                    {loadingOrders ? (
                      <div className="flex flex-col items-center justify-center py-12 gap-3">
                        <Loader2 className="text-indigo-500 animate-spin" size={24} />
                        <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold">Querying ledger records...</p>
                      </div>
                    ) : orders.length === 0 ? (
                      <div className="text-center py-16 border border-white/5 rounded-2xl bg-white/[0.01]">
                        <Package size={32} className="text-white/20 mx-auto mb-3" />
                        <p className="text-white/40 text-sm font-medium">No account orders found in history.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {orders.map((order) => (
                          <div key={order._id || order.id} className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-white/10 transition-colors">
                            <div className="flex items-center gap-4">
                              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                                <Package size={20} />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="text-sm font-bold text-white tracking-wide">
                                    Order #{order._id ? order._id.slice(-6).toUpperCase() : "UNKNOWN"}
                                  </p>
                                  <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                                    order.status === "Delivered" ? "bg-emerald-500/20 text-emerald-300" : "bg-indigo-500/20 text-indigo-300"
                                  }`}>
                                    {order.status || "Processing"}
                                  </span>
                                </div>
                                <p className="text-xs text-white/40 mt-1">
                                  {order.items ? `${order.items.length} Package Item(s)` : "Premium Streetwear Package items"}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between md:text-right border-t md:border-t-0 pt-3 md:pt-0 border-white/5">
                              <div>
                                <p className="text-[9px] uppercase text-white/30 font-black tracking-widest">Total Value</p>
                                <p className="text-sm font-black text-white mt-0.5">₹{order.totalbill || 0}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* CASE 3: SHIPPING ADDRESS TAB */}
                {activeTab === "addresses" && (
                  <motion.div
                    key="addresses"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6 text-left"
                  >
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
                      <div className="flex items-center gap-3">
                        <MapPin size={18} className="text-indigo-500" />
                        <h3 className="text-lg font-bold tracking-tight">Saved Address</h3>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-white/[0.01] border border-indigo-500/20 rounded-2xl p-5 relative group">
                        <div className="absolute top-5 right-5 text-[9px] font-black uppercase tracking-widest bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">
                          Primary Delivery
                        </div>
                        <h4 className="font-bold text-sm text-white mb-2">Home Base</h4>
                        <p className="text-xs text-white/50 leading-relaxed max-w-md">
                          402 MN Parvat Patiya, Surat, Gujarat - 395007
                        </p>
                        <p className="text-[11px] text-white/30 font-bold mt-3">Phone: +91 98765 43210</p>
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

            </div>

            {/* Core Sign Out Button Panel */}
            <button
              onClick={logout}
              className="w-full border border-white/5 text-white/40 hover:text-red-400 px-6 py-4 rounded-2xl hover:bg-red-500/5 hover:border-red-500/10 transition-all font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              <LogOut size={14} /> Log Out
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}