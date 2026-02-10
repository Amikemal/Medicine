import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Register from './screens/Register';
import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './Components/ProtectedRoute';
import AdminRoute from './Components/AdminRoute';
import AdminDashboard from './screens/AdminDashboard';
import Medicine from './Pages/Medicine'
import About from './Pages/About'
import Termpolicy from './Pages/Term and policy'
import Report from './Pages/Report'
import Pharmacy from './Pages/Pharmacy'
import Home from './Pages/Home'
import Profile from './Pages/Profile'


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin" element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          } />
  <Route path="/profile" element={<Profile/>}/>
  <Route path="/medicine" element={<Medicine/>}/>
  <Route path="/pharmacy" element={<Pharmacy/>}/>
  <Route path="/about_us" element={<About/>}/>
  <Route path="/report" element={<Report/>}/>
  <Route path="/Term_policy" element={<Termpolicy/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
