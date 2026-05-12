import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import BottomNav from './BottomNav';
import Sidebar from './Sidebar';
import { Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AppLayout = () => {
  const { profile, user } = useAuth();
  const location = useLocation();

  return (
    <div className="flex h-[100dvh] bg-dark-900 w-full overflow-hidden text-white font-sans">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main App Shell */}
      <div className="flex flex-col flex-1 w-full md:ml-64 relative">
        {/* Mobile Top Header (Hidden on Desktop) */}
        <header className="flex md:hidden items-center justify-between px-4 py-4 bg-dark-900 z-40 sticky top-0 border-b border-white/5">
          <div className="flex items-center gap-2">
          <img src="/vite.svg" alt="Logo" className="w-8 h-8 rounded-full bg-cyan-500 p-1" />
          <h1 className="text-xl font-display font-bold tracking-wide uppercase text-cyan-500">
            FitFuel AI
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-slate-400 hover:text-white transition-colors">
            <Bell size={20} />
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-sm font-bold shadow-lg shadow-cyan-500/20">
             {profile?.name?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
        </div>
        </header>

        {/* Desktop Header area if needed, otherwise just let the content flow */}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-20 md:pb-6 scroll-smooth">
          <div className="max-w-md md:max-w-6xl mx-auto w-full h-full md:p-6">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="min-h-full"
            >
              <Outlet />
            </motion.div>
          </div>
        </main>

        {/* Bottom Mobile Navigation */}
        <BottomNav />
      </div>
    </div>
  );
};

export default AppLayout;
