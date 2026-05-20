import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Lock, ShieldAlert, ArrowLeft, CheckCircle2, Loader2, KeyRound } from "lucide-react";

export default function EditProfilePage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    oldPassword: "", 
    newPassword: "", 
  });

  const [showPasswordField, setShowPasswordField] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialFetch, setInitialFetch] = useState(true);
  const [isUnauthorized, setIsUnauthorized] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setIsUnauthorized(true);
      setInitialFetch(false);
      return;
    }

    const fetchCurrentData = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/user/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFormData((prev) => ({
          ...prev,
          username: response.data.user.username,
          email: response.data.user.email,
        }));
      } catch (error) {
        if (error.response?.status === 401) {
          setIsUnauthorized(true);
        }
      } finally {
        setInitialFetch(false);
      }
    };
    fetchCurrentData();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const payload = {
        username: formData.username,
        email: formData.email,
        ...(showPasswordField && { 
            oldPassword: formData.oldPassword, 
            newPassword: formData.newPassword 
        }),
      };

      await axios.put(`${import.meta.env.VITE_BASE_URL}/user/update`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      alert("Profile updated successfully!");
      navigate("/profile");
    } catch (error) {
      if (error.response?.data?.errors) {
        alert(error.response.data.errors.map(err => err.msg).join("\n"));
      } else {
        alert(error.response?.data?.message || "Update failed. Check your old password.");
      }
    } finally {
      setLoading(false);
    }
  };

  // --- UI FOR UNAUTHORIZED ACCESS ---
  if (isUnauthorized) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.08)_0%,transparent_70%)]" />
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", damping: 25 }}
          className="text-center p-12 border border-red-500/15 bg-black/40 backdrop-blur-2xl rounded-[2.5rem] max-w-md relative z-10 shadow-[0_0_50px_rgba(239,68,68,0.05)]"
        >
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-500 border border-red-500/20">
            <ShieldAlert size={32} />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white mb-3">ACCESS DENIED</h2>
          <p className="text-white/40 text-sm font-medium mb-8 leading-relaxed">Your current operational session is unauthenticated. Please re-verify credentials.</p>
          <button 
            onClick={() => navigate("/login")}
            className="w-full bg-red-600 text-white font-black text-xs uppercase tracking-widest py-4 rounded-xl hover:bg-red-700 transition-all shadow-[0_0_30px_rgba(220,38,38,0.2)] active:scale-[0.98] cursor-pointer"
          >
            Go to Login
          </button>
        </motion.div>
      </div>
    );
  }

  // --- LOADING STATE ---
  if (initialFetch) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-4 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.05)_0%,transparent_60%)]" />
        <Loader2 className="text-indigo-500 animate-spin" size={40} />
        <div className="text-white/40 font-black text-xs uppercase tracking-[0.3em] animate-pulse">Syncing Environment</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#050505] relative overflow-hidden py-12 selection:bg-indigo-500/30">
      {/* Background Grids & Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f12_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-xl z-10"
      >
        {/* Border Glow Gradient */}
        <div className="absolute -inset-px bg-gradient-to-r from-indigo-500/20 via-white/5 to-pink-500/20 rounded-[3rem] blur-sm"></div>

        <div className="relative bg-black/60 border border-white/10 rounded-[3rem] p-10 md:p-14 text-white shadow-[0_0_80px_rgba(0,0,0,0.5)] backdrop-blur-3xl">
          
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-indigo-500 font-black tracking-[0.4em] text-[10px] uppercase mb-2">Account Management</p>
            <h2 className="text-5xl font-black tracking-tighter">EDIT PROFILE<span className="text-indigo-500">.</span></h2>
          </div>

          <form onSubmit={handleSave} className="flex flex-col gap-6 text-left">
            
            {/* Username Input Container */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex items-center gap-4 focus-within:border-indigo-500/40 focus-within:bg-indigo-500/[0.01] focus-within:shadow-[0_0_30px_rgba(79,70,229,0.05)] transition-all group">
              <div className="p-3 bg-white/5 rounded-xl group-focus-within:bg-indigo-500/10 group-focus-within:text-indigo-400 text-white/40 transition-all">
                <User size={18} />
              </div>
              <div className="flex-1">
                <label className="text-[9px] uppercase text-white/30 font-black tracking-widest block mb-0.5">Username</label>
                <input
                  type="text"
                  required
                  className="w-full bg-transparent outline-none text-sm font-bold text-white placeholder:text-white/20"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                />
              </div>
            </div>

            {/* Email Input Container */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex items-center gap-4 focus-within:border-indigo-500/40 focus-within:bg-indigo-500/[0.01] focus-within:shadow-[0_0_30px_rgba(79,70,229,0.05)] transition-all group">
              <div className="p-3 bg-white/5 rounded-xl group-focus-within:bg-indigo-500/10 group-focus-within:text-indigo-400 text-white/40 transition-all">
                <Mail size={18} />
              </div>
              <div className="flex-1">
                <label className="text-[9px] uppercase text-white/30 font-black tracking-widest block mb-0.5">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full bg-transparent outline-none text-sm font-bold text-white placeholder:text-white/20"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password Actions Divider Panel */}
            <div className="pt-2">
              <AnimatePresence mode="wait">
                {!showPasswordField ? (
                  <motion.button
                    key="toggle-btn"
                    type="button"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    onClick={() => setShowPasswordField(true)}
                    className="inline-flex items-center gap-2 text-indigo-400 text-xs font-black uppercase tracking-wider hover:text-indigo-300 transition-all ml-1 cursor-pointer"
                  >
                    <KeyRound size={14} /> Change Password?
                  </motion.button>
                ) : (
                  <motion.div 
                    key="password-fields"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ type: "spring", damping: 20, stiffness: 150 }}
                    className="space-y-5 overflow-hidden"
                  >
                    {/* Old Password Container */}
                    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex items-center gap-4 focus-within:border-indigo-500/40 focus-within:bg-indigo-500/[0.01] transition-all group">
                      <div className="p-3 bg-white/5 rounded-xl group-focus-within:bg-indigo-500/10 group-focus-within:text-indigo-400 text-white/40 transition-all">
                        <Lock size={18} />
                      </div>
                      <div className="flex-1">
                        <label className="text-[9px] uppercase text-white/30 font-black tracking-widest block mb-0.5">Current Password</label>
                        <input
                          type="password"
                          required={showPasswordField}
                          placeholder="Verify current password"
                          className="w-full bg-transparent outline-none text-sm font-bold text-white placeholder:text-white/10"
                          value={formData.oldPassword}
                          onChange={(e) => setFormData({ ...formData, oldPassword: e.target.value })}
                        />
                      </div>
                    </div>

                    {/* New Password Container */}
                    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex items-center gap-4 focus-within:border-pink-500/40 focus-within:bg-pink-500/[0.01] transition-all group">
                      <div className="p-3 bg-white/5 rounded-xl group-focus-within:bg-pink-500/10 group-focus-within:text-pink-400 text-white/40 transition-all">
                        <CheckCircle2 size={18} />
                      </div>
                      <div className="flex-1">
                        <label className="text-[9px] uppercase text-white/30 font-black tracking-widest block mb-0.5">New Access Key</label>
                        <input
                          type="password"
                          required={showPasswordField}
                          minLength={6} 
                          placeholder="Minimum 6 characters"
                          className="w-full bg-transparent outline-none text-sm font-bold text-white placeholder:text-white/10"
                          value={formData.newPassword}
                          onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                        />
                      </div>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => {
                        setShowPasswordField(false);
                        setFormData({...formData, oldPassword: "", newPassword: ""});
                      }}
                      className="text-red-400/60 hover:text-red-400 text-[10px] font-black uppercase tracking-wider ml-1 transition-colors cursor-pointer"
                    >
                      Cancel Password Update
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action Buttons Custom Layout */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                type="button"
                onClick={() => navigate("/profile")}
                className="flex-1 border border-white/5 text-white/60 hover:text-white px-6 py-4 rounded-xl hover:bg-white/5 transition-all text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeft size={14} /> Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-white text-black px-6 py-4 rounded-xl hover:bg-indigo-600 hover:text-white transition-all text-xs font-black uppercase tracking-widest disabled:opacity-40 flex items-center justify-center gap-2 shadow-[0_4px_30px_rgba(255,255,255,0.05)] cursor-pointer active:scale-[0.98]"
              >
                {loading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> Processing
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}