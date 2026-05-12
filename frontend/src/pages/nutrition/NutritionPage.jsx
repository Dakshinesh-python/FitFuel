import { useState } from 'react';
import { Search, ShoppingCart, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const categories = ['All', 'High Protein', 'Keto', 'Vegan', 'Bulk'];

const meals = [
  {
    id: 1,
    name: 'Pacific Salmon Fuel',
    price: 18.50,
    protein: 42,
    carbs: 12,
    fats: 22,
    image: '/images/salmon_bowl.png',
    aiRecommended: true,
  },
  {
    id: 2,
    name: 'Iron Peak Steak',
    price: 22.00,
    protein: 55,
    carbs: 8,
    fats: 18,
    image: '/images/steak_plate.png',
    aiRecommended: false,
  },
  {
    id: 3,
    name: 'Bio-Plant Macro',
    price: 16.00,
    protein: 28,
    carbs: 45,
    fats: 14,
    image: '/images/plant_bowl.png',
    aiRecommended: true,
  },
  {
    id: 4,
    name: 'Keto Margherita',
    price: 19.00,
    protein: 32,
    carbs: 10,
    fats: 28,
    image: '/images/keto_pizza.png',
    aiRecommended: false,
  },
];

const NutritionPage = () => {
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();

  return (
    <div className="p-4 bg-dark-900 min-h-screen pb-6">
      
      {/* Search Bar */}
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
          <Search size={18} />
        </div>
        <input
          type="text"
          className="w-full bg-dark-800 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
          placeholder="Search specialized meals..."
        />
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-2 -mx-4 px-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              activeTab === cat
                ? 'bg-lime-500 text-dark-900 shadow-[0_0_10px_rgba(204,255,0,0.3)]'
                : 'bg-dark-800 text-slate-300 hover:bg-dark-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Meal List */}
      <div className="space-y-6">
        {meals.map((meal, idx) => (
          <motion.div
            key={meal.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-dark-800 border border-white/5 rounded-2xl overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
            onClick={() => navigate(`/nutrition/meal/${meal.id}`)}
          >
            {/* Image Box */}
            <div className="relative h-48 w-full bg-dark-700">
              <img src={meal.image} alt={meal.name} className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-300" />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-800 via-transparent to-transparent opacity-80" />
              
              {/* AI Recommended Badge */}
              {meal.aiRecommended && (
                <div className="absolute top-3 left-3 bg-dark-900/60 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
                  <Sparkles size={10} className="text-cyan-400" />
                  <span className="text-[9px] font-bold tracking-wider text-white uppercase">AI Recommended</span>
                </div>
              )}
            </div>

            {/* Content Box */}
            <div className="p-4 pt-2">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-display font-bold text-white">{meal.name}</h3>
                <span className="text-lime-500 font-bold text-sm shadow-lime-500/20 drop-shadow-md">
                  ${meal.price.toFixed(2)}
                </span>
              </div>

              {/* Macros */}
              <div className="flex items-center gap-6 mb-4">
                <div className="flex flex-col">
                  <span className="text-cyan-400 font-bold text-sm">{meal.protein}g</span>
                  <span className="text-[9px] text-slate-500 uppercase tracking-widest font-medium">Protein</span>
                </div>
                <div className="w-px h-6 bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-white font-bold text-sm">{meal.carbs}g</span>
                  <span className="text-[9px] text-slate-500 uppercase tracking-widest font-medium">Carbs</span>
                </div>
                <div className="w-px h-6 bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-white font-bold text-sm">{meal.fats}g</span>
                  <span className="text-[9px] text-slate-500 uppercase tracking-widest font-medium">Fats</span>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button 
                className={`w-full py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm font-bold transition-all ${
                  meal.aiRecommended 
                    ? 'bg-cyan-500 text-dark-900 hover:bg-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                    : 'bg-dark-700 border border-cyan-500/30 text-cyan-500 hover:bg-dark-600'
                }`}
                onClick={(e) => {
                  e.stopPropagation(); // Prevents navigating to detail page
                  navigate('/cart');
                }}
              >
                <ShoppingCart size={16} />
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NutritionPage;
