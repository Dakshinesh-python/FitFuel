import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Dumbbell, Mic, Utensils, TrendingUp } from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/workout',   label: 'Workouts',  icon: Dumbbell },
  { to: '/fitbot',    label: 'FitBot',    icon: Mic },
  { to: '/nutrition', label: 'Diet',      icon: Utensils },
  { to: '/analytics', label: 'Analytics', icon: TrendingUp },
];

const BottomNav = () => {
  const { pathname } = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-dark-800 border-t border-white/5 pb-safe md:hidden">
      <div className="flex items-center justify-around px-2 py-3 max-w-md mx-auto">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? 'text-lime-500' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <div className={`p-1.5 rounded-full ${isActive ? 'bg-lime-500/10' : ''}`}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] font-medium ${isActive ? 'text-lime-500' : ''}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
