import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { WatchlistProvider } from './contexts/WatchlistContext';
import ProtectedRoute from './routes/ProtectedRoute';
import { AppLoader } from './components/ui/Skeleton/Skeleton';
import Navbar from './components/layout/Navbar/Navbar';
import Footer from './components/layout/Footer/Footer';

// Public pages
import LandingPage     from './pages/Landing/LandingPage';
import Login           from './pages/auth/Login/Login';
import Signup          from './pages/auth/Signup/Signup';
import ForgotPassword  from './pages/auth/ForgotPassword/ForgotPassword';
import ConfirmPassword from './pages/auth/ConfirmPassword/ConfirmPassword';

// App pages
import Home           from './pages/Home/Home';
import Browse         from './pages/Browse/Browse';
import MovieDetails   from './pages/MovieDetails/MovieDetails';
import SearchResults  from './pages/SearchResults/SearchResults';
import Watchlist       from './pages/Watchlist/Watchlist';
import Profile         from './pages/Profile/Profile';
import Error404         from './pages/Error404/Error404';

// Layout wrapper for authenticated pages
const AppLayout = ({ children }) => (
  <>
    <Navbar />
    <main style={{ paddingTop: 'var(--navbar-h)', minHeight: '100vh' }}>
      {children}
    </main>
    <Footer />
  </>
);

// Inner component so useAuth is inside AuthProvider
function AppRoutes() {
  const { loading } = useAuth();
  if (loading) return <AppLoader />;

  return (
    <Routes>
      {/* Public */}
      <Route path="/"                 element={<LandingPage />} />
      <Route path="/login"            element={<Login />} />
      <Route path="/signup"           element={<Signup />} />
      <Route path="/forgot-password"  element={<ForgotPassword />} />
      <Route path="/confirm-password" element={<ConfirmPassword />} />

      {/* Protected */}
      <Route path="/home" element={
        <ProtectedRoute>
          <AppLayout><Home /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/browse" element={
        <ProtectedRoute>
          <AppLayout><Browse /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/movie/:id" element={
        <ProtectedRoute>
          <AppLayout><MovieDetails /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/search-results" element={
        <ProtectedRoute>
          <AppLayout><SearchResults /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/watchlist" element={
        <ProtectedRoute>
          <AppLayout><Watchlist /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute>
          <AppLayout><Profile /></AppLayout>
        </ProtectedRoute>
      } />

      {/* 404 */}
      <Route path="*" element={<AppLayout><Error404 /></AppLayout>} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <ToastProvider>
            <WatchlistProvider>
              <AppRoutes />
            </WatchlistProvider>
          </ToastProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
