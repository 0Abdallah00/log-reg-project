import { Navigate, Route, Routes } from 'react-router-dom';
import Signup from './signup.jsx';
import Login from './Login.jsx';
import Profile from './Profile.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import './index.css';
import Search from './Search.jsx';
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/search" element={<Search />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
  path="/search"
  element={
    <ProtectedRoute>
      <Search />
    </ProtectedRoute>
  }
/>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
