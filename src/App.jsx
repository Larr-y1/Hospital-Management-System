import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './components/Forms/Login';
import AdminDashboard from './pages/Admin/AdminDashboard';
import GuardPanel from './pages/Guard/GuardPanel';
import StaffPortal from './pages/Staff/StaffPortal';
import Help from './pages/Help';
import { auth } from './services/auth';
import About from './pages/About';
import Welcome from './pages/Welcome';

function PrivateRoute({ children, allowedRoles }) {
  const user = auth.getCurrentUser();
  if (!user) {
    return <Navigate to="/login" />;
  }
  if (allowedRoles && !allowedRoles.includes(user.user_type)) {
    return <Navigate to="/home" />;
  }
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        
        {/* Welcome page - accessible to everyone */}
        <Route path="/" element={
          <Layout>
            <Welcome />
          </Layout>
        } />

        <Route path="/help" element={
          <Layout>
            <Help />
          </Layout>
        } />

        <Route path="/about" element={
          <Layout>
            <About />
          </Layout>
        } />

        {/* Home - requires authentication */}
        <Route path="/home" element={
          <PrivateRoute>
            <Layout>
              <Home />
            </Layout>
          </PrivateRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin-dashboard" element={
          <PrivateRoute allowedRoles={['admin']}>
            <Layout>
              <AdminDashboard />
            </Layout>
          </PrivateRoute>
        } />

        {/* Security Routes */}
        <Route path="/guard-panel" element={
          <PrivateRoute allowedRoles={['security']}>
            <Layout>
              <GuardPanel />
            </Layout>
          </PrivateRoute>
        } />

        {/* Staff Routes */}
        <Route path="/staff-portal" element={
          <PrivateRoute allowedRoles={['staff']}>
            <Layout>
              <StaffPortal />
            </Layout>
          </PrivateRoute>
        } />

        {/* Catch-all route - redirect to welcome page */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}


export default App;