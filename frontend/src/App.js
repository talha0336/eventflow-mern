import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Explore from './pages/Explore';
import EventDetail from './pages/EventDetail';
import StudentDashboard from './pages/StudentDashboard';
import OrganizerDashboard from './pages/OrganizerDashboard';
import CreateEvent from './pages/CreateEvent';
import CheckIn from './pages/CheckIn';
import AdminDashboard from './pages/AdminDashboard';

const Private = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',color:'#9B9BA8',fontFamily:'Space Grotesk'}}>Loading EventFlow...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/explore" />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="noise"></div>
        <Toaster position="top-center" toastOptions={{
          style: { background: '#16161F', color: '#F5F5F7', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', fontFamily: 'Inter' }
        }} />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/event/:id" element={<EventDetail />} />
          <Route path="/dashboard" element={<Private roles={['student']}><StudentDashboard /></Private>} />
          <Route path="/organizer" element={<Private roles={['organizer','admin']}><OrganizerDashboard /></Private>} />
          <Route path="/organizer/create" element={<Private roles={['organizer','admin']}><CreateEvent /></Private>} />
          <Route path="/organizer/checkin/:eventId" element={<Private roles={['organizer','admin']}><CheckIn /></Private>} />
          <Route path="/admin" element={<Private roles={['admin']}><AdminDashboard /></Private>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
