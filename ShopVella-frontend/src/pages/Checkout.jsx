import { useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";
import { 
  ShieldCheck, CreditCard, Wallet, Banknote, ChevronRight, 
  MapPin, Package, User, Phone, CheckCircle, Smartphone
} from "lucide-react";

export default function Checkout() {

  
  const { state } = useLocation();
  const navigate = useNavigate();
  
  const isFullCart = state?.isFullCart;
  const items = isFullCart 
    ? (state?.items || []) 
    : (state?.items || (state?.product ? [{ productId: state.product, quantity: state?.selectedQuantity || 1 }] : []));

  const totalAmount = items.reduce((acc, item) => {
    const price = item.productId?.price || 0;
    const qty = item.quantity || 0;
    return acc + (price * qty);
  }, 0);

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [formData, setFormData] = useState({
    fullName: "", phone: "", address: "", city: "", zipCode: "",
    cardNumber: "", expiry: "", cvv: "", upiId: ""
  });

  const handleInputChange = (e) => {
    // Only allow numbers for specific fields
    if (["phone", "cardNumber", "cvv"].includes(e.target.name)) {
      const val = e.target.value.replace(/\D/g, "");
      setFormData({ ...formData, [e.target.name]: val });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const validate = () => {
    // 1. Logistics Validation
    if (formData.fullName.trim().length < 3) return "Enter a valid full name.";
    if (!/^\d{10}$/.test(formData.phone)) return "Phone number must be exactly 10 digits.";
    if (formData.address.trim().length < 10) return "Please provide a more detailed address.";

    // 2. Conditional Payment Validation
    if (paymentMethod === "card") {
      if (!/^\d{16}$/.test(formData.cardNumber)) return "Card number must be 16 digits.";
      if (!/^\d{2}\/\d{2}$/.test(formData.expiry)) return "Expiry must be in MM/YY format.";
      if (!/^\d{3}$/.test(formData.cvv)) return "CVV must be 3 digits.";
    }

    if (paymentMethod === "upi") {
      if (!formData.upiId.includes("@")) return "Enter a valid UPI ID (e.g., name@okaxis).";
    }

    return null; // No errors
  };

const handleFinalProcess = (e) => {
  e.preventDefault();
  const error = validate();
  
  if (error) {
    alert(`⚠️ Validation Error: ${error}`);
    return;
  }

  // 1. Log for debugging to ensure the ID is actually present in this page
  console.log("Current State in Checkout:", state);
console.log("What Checkout received:", state?.passedProductId);
  // 2. Proceed with the ID hand-off
  // We take 'passedProductId' (from Order Summary) and pass it as 'orderId'
  navigate("/Success", { 
    state: { 
      orderId: state?.passedProductId,
      paymentMethod: paymentMethod // <--- ADD THIS LINE
    } 
  });
};

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 sm:p-6 pt-32 pb-20 selection:bg-indigo-500 font-sans tracking-tight">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        
        <div className="lg:col-span-8 space-y-8">
          <header className="mb-10">
            <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-2">Checkout</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 font-mono flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
              Secure Transaction Protocol v3.0
            </p>
          </header>

          {/* LOGISTICS SECTION */}
          <section className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-6 md:p-10 transition-all hover:border-white/10">
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-500"><MapPin size={24} /></div>
              <div>
                <h2 className="text-2xl font-black uppercase italic tracking-tight">Logistics</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup label="Full Name" name="fullName" value={formData.fullName} icon={<User size={16}/>} placeholder="RECIPIENT NAME" onChange={handleInputChange} />
              <InputGroup label="Phone" name="phone" value={formData.phone} icon={<Phone size={16}/>} placeholder="10-DIGIT NUMBER" onChange={handleInputChange} maxLength={10} />
              <div className="md:col-span-2">
                 <InputGroup label="Street Address" name="address" value={formData.address} placeholder="SECTOR, BUILDING, APARTMENT" onChange={handleInputChange} />
              </div>
            </div>
          </section>

          {/* PAYMENT SECTION */}
          <section className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-6 md:p-10 transition-all hover:border-white/10">
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-500"><CreditCard size={24} /></div>
              <h2 className="text-2xl font-black uppercase italic tracking-tight">Payment Method</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <PaymentTab active={paymentMethod === 'card'} icon={<CreditCard size={22} />} label="Credit Card" onClick={() => setPaymentMethod('card')} />
              <PaymentTab active={paymentMethod === 'upi'} icon={<Smartphone size={22} />} label="UPI Interface" onClick={() => setPaymentMethod('upi')} />
              <PaymentTab active={paymentMethod === 'cod'} icon={<Banknote size={22} />} label="Pay on Delivery" onClick={() => setPaymentMethod('cod')} />
            </div>

            <div className="bg-black/40 border border-white/5 rounded-[2rem] p-8 min-h-[120px] flex flex-col justify-center transition-all duration-500">
              {paymentMethod === 'card' && (
                <div className="space-y-6">
                  <input 
                    name="cardNumber" 
                    value={formData.cardNumber}
                    onChange={handleInputChange} 
                    maxLength={16}
                    placeholder="16-DIGIT CARD NUMBER" 
                    className="w-full bg-transparent border-b border-white/10 py-3 font-mono text-xl focus:border-indigo-500 outline-none transition-all placeholder:text-gray-800" 
                  />
                  <div className="grid grid-cols-2 gap-8">
                    <input 
                      name="expiry" 
                      value={formData.expiry}
                      onChange={(e) => {
                         // Simple mask for MM/YY
                         let val = e.target.value.replace(/\D/g, "");
                         if(val.length > 2) val = val.substring(0,2) + "/" + val.substring(2,4);
                         setFormData({...formData, expiry: val});
                      }} 
                      maxLength={5}
                      placeholder="MM / YY" 
                      className="bg-transparent border-b border-white/10 py-3 outline-none focus:border-indigo-500 uppercase text-[11px] font-black" 
                    />
                    <input 
                      name="cvv" 
                      type="password" 
                      value={formData.cvv}
                      onChange={handleInputChange} 
                      maxLength={3}
                      placeholder="CVV" 
                      className="bg-transparent border-b border-white/10 py-3 outline-none focus:border-indigo-500 uppercase text-[11px] font-black" 
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase text-indigo-500 tracking-widest">Enter VPA / UPI ID</label>
                  <input 
                    name="upiId" 
                    value={formData.upiId}
                    onChange={handleInputChange} 
                    placeholder="username@bank" 
                    className="w-full bg-transparent border-b border-white/10 py-3 font-mono text-xl focus:border-indigo-500 outline-none transition-all placeholder:text-gray-800" 
                  />
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="flex items-center gap-4 text-indigo-400">
                  <CheckCircle size={20} />
                  <p className="text-xs font-black uppercase tracking-widest leading-loose">
                    Order Verification via SMS required upon delivery.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* RIGHT SIDE SUMMARY */}
        <div className="lg:col-span-4">
          <div className="sticky top-32 space-y-6">
            <div className="bg-indigo-600 p-8 rounded-[3rem] shadow-3xl shadow-indigo-500/20 relative overflow-hidden group">
              <div className="relative z-10">
                <p className="text-indigo-200 uppercase font-black tracking-[0.3em] text-[10px] mb-8 italic">Final Settlement</p>
                
                <div className="mb-10">
                  <p className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mb-2">Total Payable</p>
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-5xl md:text-6xl font-black italic tracking-tighter text-white">
                      ${totalAmount.toFixed(2)}
                    </h2>
                    <span className="text-indigo-300 font-black text-[10px]">USD</span>
                  </div>
                </div>

                <button 
                  onClick={handleFinalProcess}
                  className="w-full bg-white text-black py-6 rounded-2xl font-black uppercase text-[12px] tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-black hover:text-white transition-all group active:scale-95"
                >
                  Authorize Payment <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Optimized Helper Components
function InputGroup({ label, name, value, icon, placeholder, onChange, maxLength }) {
  return (
    <div className="space-y-2">
      <label className="text-[9px] font-black uppercase text-gray-600 tracking-[0.2em] ml-2">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600">{icon}</div>}
        <input 
          name={name}
          value={value}
          onChange={onChange}
          maxLength={maxLength}
          placeholder={placeholder}
          className={`w-full bg-black/40 border border-white/5 p-5 ${icon ? 'pl-14' : 'px-6'} rounded-2xl text-[11px] font-black tracking-widest focus:border-indigo-500 outline-none transition-all focus:bg-black placeholder:text-gray-800`} 
        />
      </div>
    </div>
  );
}

function PaymentTab({ active, icon, label, onClick }) {
  return (
    <button 
      type="button"
      onClick={onClick}
      className={`p-6 rounded-[2rem] border transition-all flex flex-col items-center gap-4 ${active ? 'bg-white text-black border-white shadow-2xl' : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20'}`}
    >
      {icon}
      <span className="font-black uppercase text-[9px] tracking-[0.2em]">{label}</span>
    </button>
  );
}