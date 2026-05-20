import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Plus, Trash2, Edit3, X, Image as ImageIcon, Tag, Eye } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../utils/api';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', description: '', stock: '', price: '',
    discount: '', isNewProduct: false, sku: '',
    images: '', brand: '', category: ''
  });

  const fetchProducts = async () => {
    try {
      const res = await api.get('/product/all');
      setProducts(res.data.products || []);
    } catch (err) {
      console.error("Error loading inventory:", err);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/product/${id}`);
        fetchProducts();
      } catch (err) {
        alert(err.response?.data?.message || "Product deletion failed");
      }
    }
  };

  const handleEditClick = (product) => {
    setEditingId(product._id);
    setFormData({
      name: product.name || '',
      description: product.description || '',
      stock: product.stock || '',
      price: product.price || '',
      discount: product.discount || '',
      isNewProduct: product.isNewProduct || false,
      sku: product.sku || '',
      images: Array.isArray(product.images) ? product.images[0] : (product.images || ''),
      brand: product.brand || '',
      category: product.category || ''
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ name: '', description: '', stock: '', price: '', discount: '', isNewProduct: false, sku: '', images: '', brand: '', category: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        stock: Number(formData.stock),
        price: Number(formData.price),
        discount: Number(formData.discount || 0),
        images: [formData.images]
      };

      if (editingId) {
        await api.put(`/product/${editingId}`, payload);
      } else {
        await api.post('/product/add', payload);
      }

      handleCloseModal();
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || `Failed to ${editingId ? 'update' : 'push'} entry to database`);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#050505] text-[#F5F5F7] font-sans antialiased selection:bg-indigo-500/30 relative overflow-hidden">
      {/* High-End Tech Ambient Glows */}
      <div className="absolute top-[-15%] right-[5%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[15%] w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      <AdminSidebar />
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
        className="flex-1 p-6 md:p-12 overflow-y-auto relative z-10"
      >
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-indigo-400 font-bold tracking-[0.4em] text-[10px] uppercase mb-1.5">Store Catalog</p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/40">
              PRODUCTS MASTER<span className="text-indigo-500">.</span>
            </h1>
          </div>
          <button 
            onClick={() => { setEditingId(null); setIsModalOpen(true); }} 
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(99,102,241,0.25)] active:scale-95 flex items-center gap-2 cursor-pointer w-fit"
          >
            <Plus size={16} /> Add Product
          </button>
        </div>

        {/* Master Bento Container */}
        <div className="bg-[#0D0D11]/90 border border-white/[0.06] rounded-[2rem] backdrop-blur-3xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
          
          <div className="p-6 md:p-8 border-b border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-b from-white/[0.02] to-transparent">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.15)]">
                <Package size={20} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">Available Inventory</h3>
                <p className="text-xs text-neutral-400 mt-0.5">Live store repository catalog ledger</p>
              </div>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest bg-white/[0.03] border border-white/[0.08] px-4 py-2 rounded-xl text-neutral-300">
              Total SKUs: <span className="text-indigo-400 font-mono text-sm ml-1 font-bold">{String(products.length).padStart(2, '0')}</span>
            </div>
          </div>

          {/* Luxury Table Grid */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-white/[0.01] text-[10px] uppercase tracking-[0.2em] text-neutral-400 border-b border-white/[0.06]">
                <tr>
                  <th className="px-8 py-5 font-bold">Product Blueprint</th>
                  <th className="px-8 py-5 font-bold">Product ID</th>
                  <th className="px-8 py-5 font-bold">Price Matrix</th>
                  <th className="px-8 py-5 font-bold">Stock Metrics</th>
                  <th className="px-8 py-5 text-center font-bold">Control Panel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04] text-neutral-200">
                {products.map((product, idx) => (
                  <tr key={product._id || idx} className="hover:bg-white/[0.02] transition-all duration-200 group">
                    
                    {/* 1. PRODUCT DETAILS WITH IMAGE PREVIEW */}
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-neutral-900 border border-white/[0.08] overflow-hidden flex items-center justify-center shrink-0 relative group-hover:border-indigo-500/40 transition-colors">
                          {product.images && product.images[0] ? (
                            <img 
                              src={Array.isArray(product.images) ? product.images[0] : product.images} 
                              alt={product.name} 
                              className="w-full h-full object-cover transform scale-95 group-hover:scale-105 transition-transform duration-300"
                              onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                            />
                          ) : null}
                          <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center text-neutral-600 hidden" style={{ display: (!product.images || !product.images[0]) ? 'flex' : 'none' }}>
                            <ImageIcon size={18} />
                          </div>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-bold text-white tracking-wide truncate max-w-[220px]">
                            {product.name}
                          </span>
                          <span className="text-[10px] text-neutral-400 font-mono flex items-center gap-1 mt-1 bg-white/[0.03] px-1.5 py-0.5 rounded w-fit border border-white/[0.04]">
                            <Tag size={10} className="text-neutral-500" />
                            {product.category || "General"}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* 2. DYNAMIC MONOSPACED ID CHUNK */}
                    <td className="px-8 py-5">
                      <span className="font-mono text-xs text-indigo-400 bg-indigo-500/5 border border-indigo-500/10 px-2.5 py-1.5 rounded-lg font-bold tracking-wider">
                        #{product._id ? `${product._id.slice(0, 8).toUpperCase()}...${product._id.slice(-4).toUpperCase()}` : `SKU-${1000 + idx}`}
                      </span>
                    </td>

                    {/* 3. PREMIUM BILLING PRICE & DISCOUNT INDICATOR */}
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span className="font-mono font-black text-sm text-white">
                          ₹{product.price}
                        </span>
                        {product.discount > 0 && (
                          <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mt-0.5 flex items-center gap-1">
                            {product.discount}% Off matrix
                          </span>
                        )}
                      </div>
                    </td>

                    {/* 4. STOCK STATUS METRICS */}
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${product.stock > 5 ? 'bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.5)]' : 'bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.5)]'}`} />
                        <span className="font-mono text-xs text-neutral-300 font-medium">
                          {product.stock} available
                        </span>
                      </div>
                    </td>

                    {/* 5. CONTROL OPERATIONS PANEL */}
                    <td className="px-8 py-5 text-center">
                      <div className="flex justify-center gap-2.5">
                        <button 
                          onClick={() => handleEditClick(product)} 
                          className="p-2.5 bg-white/[0.02] border border-white/[0.05] hover:bg-indigo-600/10 rounded-xl text-neutral-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-all duration-200 cursor-pointer"
                          title="Modify Entry"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button 
                          onClick={() => handleDelete(product._id)} 
                          className="p-2.5 bg-white/[0.02] border border-white/[0.05] hover:bg-red-600/10 rounded-xl text-neutral-400 hover:text-red-400 hover:border-red-500/30 transition-all duration-200 cursor-pointer"
                          title="Purge Entry"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* Product Entry Form Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-[#0C0C10] border border-white/[0.08] rounded-[2.5rem] w-full max-w-2xl max-h-[85vh] overflow-y-auto no-scrollbar p-8 md:p-10 relative shadow-[0_50px_100px_rgba(0,0,0,0.9)]"
            >
              <button onClick={handleCloseModal} className="absolute top-6 right-6 text-neutral-500 hover:text-white cursor-pointer transition-colors"><X size={22} /></button>
              
              <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                {editingId ? "EDIT CATALOG ENTRY" : "NEW CATALOG ENTRY"}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-5 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block mb-2">Product Title</label>
                    <input required type="text" className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 focus:border-indigo-500 outline-none text-white transition-colors" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block mb-2">SKU Code</label>
                    <input required type="text" className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 focus:border-indigo-500 outline-none text-white transition-colors" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block mb-2">Description</label>
                  <textarea required rows="2" className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 focus:border-indigo-500 outline-none text-white resize-none transition-colors" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block mb-2">Price (₹)</label>
                    <input required type="number" step="0.01" className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 focus:border-indigo-500 outline-none text-white transition-colors" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block mb-2">Discount (%)</label>
                    <input type="number" className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 focus:border-indigo-500 outline-none text-white transition-colors" value={formData.discount} onChange={e => setFormData({...formData, discount: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block mb-2">Stock Units</label>
                    <input required type="number" className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 focus:border-indigo-500 outline-none text-white transition-colors" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block mb-2">Brand</label>
                    <input required type="text" className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 focus:border-indigo-500 outline-none text-white transition-colors" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block mb-2">Category</label>
                    <input required type="text" className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 focus:border-indigo-500 outline-none text-white transition-colors" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block mb-2">Image URL</label>
                  <input required type="url" className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 focus:border-indigo-500 outline-none text-white transition-colors" value={formData.images} onChange={e => setFormData({...formData, images: e.target.value})} />
                </div>
                
                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all mt-4 cursor-pointer shadow-[0_10px_25px_rgba(99,102,241,0.2)] active:scale-[0.98]">
                  {editingId ? "Update Database Entry" : "Publish to Database"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}