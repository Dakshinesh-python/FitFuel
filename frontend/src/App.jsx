import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import PublicRoute from './routes/PublicRoute';
import AppLayout from './components/layout/AppLayout';

// ─── Pages (lazy imports to be added later) ──────────────
// Auth
import LoginPage    from './pages/auth/LoginPage';
import SignupPage   from './pages/auth/SignupPage';
// Dashboard
import DashboardPage from './pages/dashboard/DashboardPage';
// Nutrition
import NutritionPage from './pages/nutrition/NutritionPage';
import MealDetailPage from './pages/nutrition/MealDetailPage';
// Cart
import CartPage from './pages/cart/CartPage';
// Workout
import WorkoutPage   from './pages/workout/WorkoutPage';
// Profile
import ProfilePage   from './pages/profile/ProfilePage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a1a27',
              color: '#f1f5f9',
              border: '1px solid rgba(255,255,255,0.08)',
            },
          }}
        />
        <Routes>
          {/* Redirect root */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Public (auth) routes */}
          <Route element={<PublicRoute />}>
            <Route path="/login"  element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Route>

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/nutrition" element={<NutritionPage />} />
              <Route path="/nutrition/meal/:id" element={<MealDetailPage />} />
              <Route path="/cart"      element={<CartPage />} />
              <Route path="/workout"   element={<WorkoutPage />} />
              <Route path="/profile"   element={<ProfilePage />} />
            </Route>
          </Route>

          {/* 404 fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
