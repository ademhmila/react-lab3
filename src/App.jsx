import { Routes, Route } from 'react-router-dom';
import { useTheme } from './contexts/ThemeContext';

// Components & Pages
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProfilePage from './pages/ProfilePage';
import UserDetailPage from './pages/UserDetailPage';
import FakeLoginPage from './pages/FakeLoginPage';
import NotFoundPage from './pages/NotFoundPage';

// Part 5 Imports
import DashboardPage from './pages/DashboardPage';
import ItemDetailPage from './pages/ItemDetailPage';
import ProtectedRoute from './components/ProtectedRoute';

// Part 1 Components (For testing)
import TitleCounter from './components/TitleCounter';
import WindowSize from './components/WindowSize';
import PostViewer from './components/PostViewer';

function App() {
  const { theme } = useTheme();

  const appStyles = {
    backgroundColor: theme === 'light' ? '#ffffff' : '#333333',
    color: theme === 'light' ? '#000000' : '#ffffff',
    minHeight: '100vh',
    padding: '20px',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={appStyles}>
      <h1>Lab 3: The Final App 🎉</h1>
      <Navigation />

      <div style={{ marginTop: '20px' }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<FakeLoginPage />} />
          <Route path="/users/:id" element={<UserDetailPage />} />

          {/* Protected Routes - Wrapped in <ProtectedRoute> */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dashboard/items/:id" 
            element={
              <ProtectedRoute>
                <ItemDetailPage />
              </ProtectedRoute>
            } 
          />

          {/* Catch-all 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      <hr style={{ margin: '40px 0 20px 0' }} />
      <h3>Part 1 Side Effects (Always Visible for testing)</h3>
      <TitleCounter />
      <WindowSize />
      <PostViewer />
    </div>
  );
}

export default App;