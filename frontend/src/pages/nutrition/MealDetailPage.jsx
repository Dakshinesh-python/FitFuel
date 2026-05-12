import { ArrowLeft, Star, Clock, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MealDetailPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-900 text-white pb-24 relative">
      {/* Top Image Banner */}
      <div className="relative h-72 w-full">
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-dark-900/40 backdrop-blur-md flex items-center justify-center text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <img 
          src="/images/salmon_bowl.png" 
          alt="Glazed Arctic Salmon" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
        
        {/* Title area over image */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex gap-2 mb-2">
            <span className="bg-lime-500/20 text-lime-400 border border-lime-500/30 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">High Protein</span>
            <span className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Low Carb</span>
          </div>
          <h1 className="text-3xl font-display font-bold leading-tight drop-shadow-lg">Glazed Arctic<br/>Salmon</h1>
          
          <div className="flex items-center gap-4 mt-2 text-sm text-slate-300">
            <div className="flex items-center gap-1">
              <Star size={14} className="text-lime-500 fill-lime-500" />
              <span className="font-medium text-white">4.9</span>
              <span className="text-xs text-slate-400">(120+)</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span className="font-medium text-white">25-30 min</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Performance Profile */}
        <div className="bg-dark-800 border border-white/5 p-4 rounded-2xl">
          <h2 className="text-lg font-bold mb-2">The Performance Profile</h2>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">
            Meticulously prepared Arctic Salmon glazed with a citrus-infused ginger reduction. Served over a bed of protein-rich tri-color quinoa and charred seasonal asparagus. Engineered for metabolic optimization and rapid muscle recovery.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="bg-dark-700 px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 border border-white/5 text-slate-300">
               <span className="text-lime-500">∅</span> 100% Organic
            </span>
            <span className="bg-dark-700 px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 border border-white/5 text-slate-300">
               <span className="text-cyan-500">⚡</span> BPA Free Packaging
            </span>
          </div>
        </div>

        {/* Nutrition Facts */}
        <div className="bg-dark-800 border border-lime-500/20 p-4 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-lime-500" />
          
          <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
            <h3 className="text-[10px] font-bold text-lime-500 uppercase tracking-widest">Nutrition Facts</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold">540</span>
              <span className="text-xs text-slate-400">kcal</span>
            </div>
          </div>

          <div className="flex justify-between items-end px-2">
             <div className="flex flex-col items-center">
                <span className="text-[10px] text-slate-500 font-bold tracking-widest mb-1">PROTEIN</span>
                <span className="text-lg font-bold">42g</span>
                <div className="w-12 h-1 bg-white rounded-full mt-2" />
             </div>
             <div className="flex flex-col items-center">
                <span className="text-[10px] text-slate-500 font-bold tracking-widest mb-1">CARBS</span>
                <span className="text-lg font-bold text-lime-500">24g</span>
                <div className="w-12 h-1 bg-lime-500 rounded-full mt-2" />
             </div>
             <div className="flex flex-col items-center">
                <span className="text-[10px] text-slate-500 font-bold tracking-widest mb-1">FAT</span>
                <span className="text-lg font-bold">18g</span>
                <div className="w-12 h-1 bg-white/20 rounded-full mt-2" />
             </div>
          </div>
        </div>

        {/* Customise */}
        <div>
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
            <span className="text-cyan-500">☷</span> Customize Meal
          </h2>
          <div className="space-y-3">
            <div className="bg-dark-800 border border-white/5 p-3 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-lg bg-dark-700 flex items-center justify-center text-slate-400">🥩</div>
                 <div>
                   <p className="font-semibold text-sm">Double Protein</p>
                   <p className="text-xs text-slate-500">+20g Salmon fillet</p>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lime-500 font-bold text-sm">+$4.50</span>
                <div className="w-5 h-5 rounded-full border border-slate-500" />
              </div>
            </div>

            <div className="bg-dark-800 border border-white/5 p-3 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-lg bg-dark-700 flex items-center justify-center text-slate-400">🍚</div>
                 <div>
                   <p className="font-semibold text-sm">Cauliflower Rice</p>
                   <p className="text-xs text-slate-500">Replace Quinoa (-150 kcal)</p>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-white font-bold text-sm">FREE</span>
                <div className="w-5 h-5 rounded-full border-[5px] border-white bg-dark-800" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Add to Cart */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-dark-900/80 backdrop-blur-xl border-t border-white/10 z-50 flex items-center justify-between">
         <div>
           <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Total Price</p>
           <p className="text-2xl font-bold text-white">$18.90</p>
         </div>
         <button className="bg-cyan-500 text-dark-900 px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:bg-cyan-400 transition-colors active:scale-95">
           <ShoppingBag size={18} />
           Add to Cart
         </button>
      </div>

    </div>
  );
};

export default MealDetailPage;
