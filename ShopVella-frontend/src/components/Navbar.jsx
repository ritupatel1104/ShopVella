import { Link, useNavigate, useLocation } from "react-router-dom";
import { 
  ShoppingCart, Heart, User, LogOut, 
  LayoutDashboard, Menu, X 
} from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion"; 

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (token) {
      axios.get(`${import.meta.env.VITE_BASE_URL}/user/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      })
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    setIsMobileMenuOpen(false);
    navigate("/login");
  };

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full py-4 px-4 md:px-10 border-b border-white/5 bg-[#050505] sticky top-0 z-[100]">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LEFT: LOGO */}
        <Link to="/home" className="text-xl md:text-2xl font-black text-white tracking-tighter shrink-0">
          SHOP<span className="bg-gradient-to-r from-indigo-500 via-purple-400 to-pink-500 bg-clip-text text-transparent">VELLA</span>
        </Link>

        {/* MIDDLE: NAV LINKS (Desktop) */}
        <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em]">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`${
                isActive(link.path) ? "text-white" : "text-gray-400"
              } hover:text-white transition-colors duration-300`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* RIGHT: ICONS & AUTH */}
        <div className="flex items-center gap-3 md:gap-6">
          <div className="flex items-center gap-3 md:gap-5 text-gray-400">
            {token ? (
              <>
                <Link to="/wishlist" className="hover:text-pink-500 transition-colors">
                  <Heart size={18} />
                </Link>
                <Link to="/cart" className="hover:text-indigo-500 transition-colors">
                  <ShoppingCart size={18} />
                </Link>
                <Link to="/profile" className="hidden sm:block hover:text-white transition-colors">
                  <User size={18} />
                </Link>
                
                <button onClick={logout} className="hidden sm:block hover:text-red-500 transition-colors">
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <Link to="/login" className="bg-white text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all">
                Sign In
              </Link>
            )}

            {/* Menu Toggle Trigger - Positioned safely */}
            <button 
              className="md:hidden text-white p-1 relative z-[100000] focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* FIXED MOBILE MENU OVERLAY - No more overlaps */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[99999] md:hidden bg-[#050505] w-screen h-screen">
          
          {/* Main Container Layer for Mobile Grid Links */}
          <div className="h-full flex flex-col p-8 pt-28 justify-between overflow-y-auto">
            
            {/* Top Menu Section Links */}
            <div className="flex flex-col gap-3">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500/60 mb-4 px-2">
                Menu Selection
              </p>
              
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-2xl font-bold uppercase tracking-tighter px-4 py-5 rounded-2xl transition-all duration-300 flex justify-between items-center ${
                    isActive(link.path) 
                      ? "bg-white/10 text-white border border-white/10" 
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <motion.div 
                      layoutId="activeDot"
                      className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,1)]" 
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Bottom Account Action Buttons */}
            <div className="mb-10 space-y-4">
              {token ? (
                <div className="grid grid-cols-2 gap-4">
                  <Link 
                    to="/profile" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="bg-white/5 border border-white/10 text-white text-center py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center"
                  >
                    Account
                  </Link>
                  <button 
                    onClick={logout}
                    className="bg-red-500/20 border border-red-500/20 text-red-500 text-center py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full bg-indigo-600 text-white text-center py-5 rounded-2xl text-xs font-black uppercase tracking-[0.2em]"
                >
                  Enter Shopvella
                </Link>
              )}
            </div>

          </div>
        </div>
      )}
    </nav>
  );
}