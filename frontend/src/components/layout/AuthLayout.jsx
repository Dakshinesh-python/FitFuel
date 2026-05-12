import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

/**
 * Full-page auth layout — used by Login and Signup pages.
 * Left panel: branding + feature highlights
 * Right panel: form content (children)
 */
const AuthLayout = ({ children, title, subtitle }) => (
  <div className="min-h-screen flex bg-dark-900">
    {/* ── Left branding panel ───────────────────────────── */}
    <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12
                    bg-gradient-to-br from-dark-800 via-dark-700 to-dark-900">
      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Logo */}
      <div className="flex items-center gap-3 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
          <Zap size={20} className="text-white" />
        </div>
        <span className="text-white font-display font-bold text-xl">FitFuel AI</span>
      </div>

      {/* Feature list */}
      <div className="relative z-10 space-y-6">
        <div>
          <h2 className="text-4xl font-display font-bold text-white leading-tight mb-3">
            Your AI-powered <br />
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              fitness co-pilot
            </span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Track workouts, log nutrition, and get personalised recommendations — all in one place.
          </p>
        </div>

        <div className="space-y-4">
          {[
            { emoji: '🏋️', label: 'Smart Workout Logging',       desc: 'Log sets, reps, weight with ease' },
            { emoji: '🥗', label: 'AI Nutrition Tracking',        desc: 'Real-time macro breakdown' },
            { emoji: '📈', label: 'Progress Analytics',           desc: 'Beautiful charts & insights' },
            { emoji: '🔐', label: 'Secure Authentication',        desc: 'Powered by Supabase' },
          ].map(({ emoji, label, desc }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-dark-600 border border-white/8 flex items-center justify-center text-xl flex-shrink-0">
                {emoji}
              </div>
              <div>
                <p className="text-white text-sm font-semibold">{label}</p>
                <p className="text-slate-500 text-xs">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer quote */}
      <p className="text-slate-600 text-xs relative z-10">
        "The only bad workout is the one that didn't happen."
      </p>
    </div>

    {/* ── Right form panel ──────────────────────────────── */}
    <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative">
      {/* Mobile logo */}
      <div className="absolute top-6 left-6 flex items-center gap-2 lg:hidden">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
          <Zap size={15} className="text-white" />
        </div>
        <span className="text-white font-display font-bold">FitFuel AI</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        {(title || subtitle) && (
          <div className="mb-8">
            {title   && <h1 className="text-2xl font-display font-bold text-white mb-1">{title}</h1>}
            {subtitle && <p className="text-slate-400 text-sm">{subtitle}</p>}
          </div>
        )}
        {children}
      </motion.div>
    </div>
  </div>
);

export default AuthLayout;
