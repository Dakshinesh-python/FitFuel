import { useAuth } from '../../context/AuthContext';

const ProfilePage = () => {
  const { user, profile, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-8">
      <div className="card max-w-md w-full text-center">
        {/* Avatar */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4">
          {(profile?.name || user?.email || 'U')[0].toUpperCase()}
        </div>

        <h1 className="text-2xl font-display font-bold text-white mb-1">
          {profile?.name || 'Your Name'}
        </h1>
        <p className="text-slate-400 text-sm mb-6">{user?.email}</p>

        <div className="space-y-2 text-left text-sm mb-8">
          {[
            ['Goal',     profile?.profile?.fitnessGoal   || '—'],
            ['Activity', profile?.profile?.activityLevel || '—'],
            ['Weight',   profile?.profile?.weight ? `${profile.profile.weight} kg` : '—'],
            ['Height',   profile?.profile?.height ? `${profile.profile.height} cm` : '—'],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between px-4 py-2.5 bg-dark-600 rounded-xl">
              <span className="text-slate-400">{label}</span>
              <span className="text-white font-medium">{val}</span>
            </div>
          ))}
        </div>

        <button onClick={signOut} className="btn-secondary w-full">
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
