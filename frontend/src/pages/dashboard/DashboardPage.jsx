import { useAuth } from '../../context/AuthContext';
import { Activity, Utensils, Dumbbell, TrendingUp } from 'lucide-react';

const DashboardPage = () => {
  const { user, profile } = useAuth();
  const displayName = profile?.name || user?.email?.split('@')[0] || 'Athlete';

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-white">
            Welcome back, <span className="gradient-text">{displayName}</span> 👋
          </h1>
          <p className="text-slate-400 mt-1">Here's your fitness overview for today.</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Calories Today',   value: '—',  icon: Activity,  color: 'text-brand-400' },
            { label: 'Protein (g)',       value: '—',  icon: Utensils,  color: 'text-accent-400' },
            { label: 'Workouts This Week',value: '—',  icon: Dumbbell,  color: 'text-blue-400' },
            { label: 'Streak (days)',     value: '—',  icon: TrendingUp,color: 'text-orange-400' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="card flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-white/5 ${color}`}>
                <Icon size={22} />
              </div>
              <div>
                <p className="text-slate-400 text-sm">{label}</p>
                <p className="text-white text-2xl font-bold">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Chart placeholder */}
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Weekly Progress</h2>
          <div className="h-48 flex items-center justify-center text-slate-500 text-sm border border-dashed border-white/10 rounded-xl">
            Charts powered by Recharts — coming in Phase 2
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
