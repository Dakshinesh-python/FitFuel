import { ArrowLeft, MapPin, CreditCard, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-900 text-white pb-6 relative">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-white/5 sticky top-0 bg-dark-900/80 backdrop-blur-md z-40">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-white/5">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold font-display flex-1">Your Fuel Kit</h1>
        <div className="bg-dark-700 px-3 py-1 rounded-full text-xs font-bold tracking-wider text-slate-300">
          3 ITEMS
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Cart Items */}
        <div className="bg-dark-800 border border-white/5 rounded-2xl p-2 space-y-2">
          
          {/* Item 1 */}
          <div className="flex gap-4 p-2 border-b border-white/5 pb-4">
            <div className="w-16 h-16 rounded-xl bg-dark-700 border border-cyan-500/20 overflow-hidden flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.1)] relative">
              {/* Fake product placeholder */}
              <div className="w-8 h-10 bg-cyan-900 rounded border border-cyan-500/50 flex items-center justify-center text-[8px] text-cyan-300">ISO</div>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold leading-tight">Nitrolso® Pure Isolate</h3>
                <span className="text-white font-medium">$74.99</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Chocolate Midnight / 2.2kg</p>
              
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center bg-dark-900 rounded-lg border border-white/5 overflow-hidden">
                  <button className="px-3 py-1 text-slate-400 hover:bg-white/5 transition-colors">−</button>
                  <span className="px-2 text-sm font-bold w-6 text-center">01</span>
                  <button className="px-3 py-1 text-slate-400 hover:bg-white/5 transition-colors">+</button>
                </div>
                <button className="text-[10px] font-bold text-red-500 uppercase flex items-center gap-1 hover:text-red-400">
                  <span className="text-lg mb-0.5">⊗</span> REMOVE
                </button>
              </div>
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex gap-4 p-2 pt-2">
            <div className="w-16 h-16 rounded-xl bg-dark-700 border border-cyan-500/20 overflow-hidden flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.1)] relative">
              <div className="w-6 h-10 bg-cyan-600 rounded-sm border border-cyan-400/50" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold leading-tight">NeuralDrive Pre-Workout</h3>
                <span className="text-white font-medium">$49.99</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Electric Blue Razz / 30 Servings</p>
              
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center bg-dark-900 rounded-lg border border-white/5 overflow-hidden">
                  <button className="px-3 py-1 text-slate-400 hover:bg-white/5 transition-colors">−</button>
                  <span className="px-2 text-sm font-bold w-6 text-center">01</span>
                  <button className="px-3 py-1 text-slate-400 hover:bg-white/5 transition-colors">+</button>
                </div>
                <button className="text-[10px] font-bold text-red-500 uppercase flex items-center gap-1 hover:text-red-400">
                  <span className="text-lg mb-0.5">⊗</span> REMOVE
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Destination block */}
        <div className="bg-dark-800 border border-white/5 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-3">
             <div className="flex items-center gap-2">
               <MapPin size={16} className="text-slate-400" />
               <h3 className="font-bold text-sm">Destination</h3>
             </div>
             <button className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Edit</button>
          </div>
          <div className="bg-dark-900 border border-white/5 rounded-xl p-3">
            <p className="font-bold text-sm text-white">Alex Thorne</p>
            <p className="text-xs text-slate-400 mt-1">248 Cyber Plaza, District 7<br/>Neo Tokyo, 150-0002</p>
            <div className="flex items-center gap-1.5 mt-3 text-[10px] font-bold text-lime-500">
              <Zap size={10} className="fill-lime-500" />
              EXPRESS DRONE DELIVERY
            </div>
          </div>
        </div>

        {/* Payment block */}
        <div className="bg-dark-800 border border-white/5 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-3">
             <div className="flex items-center gap-2">
               <CreditCard size={16} className="text-slate-400" />
               <h3 className="font-bold text-sm">Payment</h3>
             </div>
             <button className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Change</button>
          </div>
          <div className="bg-dark-900 border border-white/5 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="bg-white/10 px-2 py-1 rounded text-[10px] font-bold font-mono">VISA</div>
               <div>
                 <p className="text-sm font-bold">•••• 8829</p>
                 <p className="text-[9px] text-slate-500">EXP 12/28</p>
               </div>
            </div>
            <div className="w-5 h-5 rounded-full border-2 border-lime-500 flex items-center justify-center">
               <div className="w-2.5 h-2.5 bg-lime-500 rounded-full" />
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-dark-800 border border-cyan-500/20 rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 shadow-[0_0_15px_#00E5FF]" />
          
          <h3 className="font-bold text-lg mb-4">Order Summary</h3>
          
          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex justify-between">
              <span>Cart Subtotal</span>
              <span className="text-white font-medium">$124.98</span>
            </div>
            <div className="flex justify-between">
              <span>Fuel Express Delivery</span>
              <span className="text-white font-medium">$12.00</span>
            </div>
            <div className="flex justify-between">
              <span>Protocol Tax</span>
              <span className="text-white font-medium">$8.40</span>
            </div>
          </div>

          <div className="flex justify-between items-end mt-6 pt-4 border-t border-white/10">
            <span className="text-sm text-slate-400">Total Investment</span>
            <span className="text-3xl font-bold text-lime-500 shadow-lime-500/20 drop-shadow-md">$145.38</span>
          </div>

          {/* Delivery banner */}
          <div className="bg-dark-900 border border-lime-500/20 rounded-xl p-3 mt-5">
            <div className="flex items-center gap-2 mb-1">
              <Zap size={14} className="text-lime-500 fill-lime-500" />
              <span className="text-xs font-bold text-lime-500">ETA: 45 MINUTES</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Your performance kit is being staged for drone dispatch. Real-time telemetry available after checkout.
            </p>
          </div>

          <button className="w-full mt-5 bg-cyan-500 hover:bg-cyan-400 text-dark-900 py-4 rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-colors active:scale-95">
            PLACE ORDER <ArrowLeft size={16} className="rotate-180" />
          </button>
          
          <p className="text-center text-[8px] uppercase tracking-widest text-slate-500 mt-4">
            Secure AES-256 Encrypted Transaction
          </p>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
