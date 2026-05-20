import { useEffect, useState } from "react";
import api from "../utils/api";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  ShoppingBag, Heart, CheckCircle, X, Star, 
  ArrowRight, ChevronLeft, Search, Filter, Eye
} from "lucide-react";

export default function Shop() {
  const navigate = useNavigate();
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    api.get('/product/all')
      .then(res => {
        setProducts(res.data.products || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err.response?.data);
        setLoading(false);
      });
  }, []);

  // Derived Logic
  const categories = ["All", ...new Set(products.map(p => p.category).filter(Boolean))];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (product.brand && product.brand.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = async (e, productId) => {
    e.stopPropagation(); 
    try {
      await api.post('/cart/add', { item: { productId, quantity: 1 } });
      showToast("Added to Cart!");
    } catch (err) {
      showToast(err.response?.data?.message || "Error adding to cart");
    }
  };

  const handleAddToWishlist = async (e, productId) => {
    e.stopPropagation();
    try {
      await api.post('/wishlist/add', { productId });
      showToast("Added to Wishlist!");
    } catch (err) {
      showToast(err.response?.data?.message || "Error updating wishlist");
    }
  };

  const showToast = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 3000);
  };

  if (loading) return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center text-indigo-400 font-bold tracking-widest text-xs uppercase font-mono">
      <div className="flex items-center gap-3">
        <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <span>Loading Collection...</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 sm:p-8 md:p-12 pt-28 relative overflow-hidden selection:bg-indigo-500/30">
      
      {/* Soft Ambient Background Light Fields */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/[0.02] rounded-full blur-[120px] pointer-events-none" />

      {/* Premium Toast Notification */}
      <AnimatePresence>
        {statusMsg && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-8 left-8 z-[110] bg-zinc-900/90 border border-white/10 text-white px-6 py-3.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-3 font-semibold text-xs tracking-wider uppercase backdrop-blur-xl"
          >
            <CheckCircle size={15} className="text-indigo-400" /> 
            <span>{statusMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Panel with Filters & Search preserved exactly as your search bar alignment */}
      <header className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/[0.04] pb-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight uppercase italic bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent">
            All Products<span className="text-indigo-500">_</span>
          </h1>
          <p className="text-zinc-500 mt-2 uppercase tracking-[0.25em] text-[10px] font-bold">Find what fits your life.</p>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-52 group">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none group-focus-within:text-indigo-400 transition-colors" size={15} />
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-zinc-900/40 border border-white/[0.06] rounded-2xl pl-11 pr-10 py-3.5 outline-none focus:border-indigo-500/50 transition-all appearance-none cursor-pointer font-bold text-xs uppercase tracking-wider text-zinc-300 shadow-inner"
            >
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-[#0b0b0f] text-white">{cat}</option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 border-r border-b border-zinc-500 pointer-events-none rotate-45 group-hover:border-white transition-colors" />
          </div>

          <div className="relative w-full sm:w-72 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/40 border border-white/[0.06] focus:border-indigo-500/50 rounded-2xl pl-11 pr-4 py-3.5 outline-none transition-all font-medium text-sm text-white placeholder-zinc-600 shadow-inner"
            />
          </div>
        </div>
      </header>

      {/* High-End Editorial Product Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
        {filteredProducts.map((product) => {
          const finalPrice = product.discount > 0 
            ? product.price - (product.price * (product.discount / 100)) 
            : product.price;

          return (
            <motion.div 
              key={product._id} 
              onClick={() => navigate(`/product/${product._id}`)} 
              className="group flex flex-col bg-[#0A0A0F]/60 border border-white/[0.03] hover:border-white/[0.08] rounded-[2.2rem] p-3 transition-all duration-300 hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] cursor-pointer relative"
              whileHover={{ y: -4 }}
            >
              {/* Image Frame Holder */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.8rem] bg-zinc-950 border border-white/[0.02]">
                <img 
                  src={product.images[0]} 
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-60 group-hover:blur-[1px]"
                  alt={product.name}
                  loading="lazy"
                />

                {/* Floating Tags Controls */}
                <div className="absolute top-3.5 inset-x-3.5 flex justify-between items-start z-20">
                  {product.discount > 0 ? (
                    <span className="text-[9px] font-black tracking-widest uppercase px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-800 text-white shadow-lg border border-white/10">
                      {product.discount}% OFF
                    </span>
                  ) : <div />}

                  {/* Actions Right Side Column */}
                  <div className="flex flex-col gap-2">
                    {/* High-End Soft Blur Wishlist Heart */}
                    <button 
                      onClick={(e) => handleAddToWishlist(e, product._id)}
                      className="p-2.5 bg-[#050508]/60 backdrop-blur-md border border-white/10 rounded-xl text-zinc-400 hover:text-pink-500 hover:bg-[#050508]/90 transition-all duration-200 cursor-pointer active:scale-90 shadow-md"
                    >
                      <Heart size={14} fill={product.isWishlisted ? "currentColor" : "none"} />
                    </button>

                    {/* Dedicated Floating Bag Icon for Add to Cart */}
                    <button 
                      onClick={(e) => handleAddToCart(e, product._id)}
                      className="p-2.5 bg-[#050508]/60 backdrop-blur-md border border-white/10 rounded-xl text-zinc-400 hover:text-indigo-400 hover:bg-[#050508]/90 transition-all duration-200 cursor-pointer active:scale-90 shadow-md"
                    >
                      <ShoppingBag size={14} />
                    </button>
                  </div>
                </div>

                {/* Premium View Product Sliding Button on Hover */}
                <div className="absolute inset-x-3.5 bottom-3.5 z-20 pointer-events-none group-hover:pointer-events-auto">
                  <div 
                    className="w-full bg-white text-black hover:bg-zinc-100 py-3.5 px-4 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_15px_30px_rgba(0,0,0,0.5)] font-mono"
                  >
                    <Eye size={13} />
                    <span>View Product</span>
                  </div>
                </div>

                {/* Subtle Shadow Veil */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Product Info Block */}
              <div className="p-4 pt-5 flex flex-col flex-1 justify-between gap-3">
                <div className="flex justify-between items-start gap-3">
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-sm text-zinc-200 group-hover:text-indigo-400 transition-colors tracking-wide truncate">
                      {product.name}
                    </h3>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-0.5">
                      {product.category || "Exclusive"}
                    </p>
                  </div>

                  {/* Modern Luxury Price Matrix */}
                  <div className="flex flex-col items-end shrink-0">
                    <span className="text-base font-black text-white italic tracking-tight font-mono">
                      ${finalPrice.toFixed(2)}
                    </span>
                    {product.discount > 0 && (
                      <span className="text-[10px] font-mono text-zinc-600 line-through mt-0.5">
                        ${product.price.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
            </motion.div>
          );
        })}
      </div>

      {/* Safe Modal Layout Wrapper */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[100]"
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}