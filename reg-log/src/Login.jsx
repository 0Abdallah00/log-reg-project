import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './signup.css';

export default function Login() {
  const [Email, setEmail] = useState('');
  const [Password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:3001/login', {
        Email,
        Password,
      });

      if (result.data.status === 'success' && result.data.token) {
        localStorage.setItem('token', result.data.token);
        navigate('/profile');
      } else {
        setError(result.data.message || 'تعذر تسجيل الدخول. تحققي من البيانات.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'تعذر الاتصال بالسيرفر. تأكدي أنه يعمل.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="form-container" onSubmit={handleLogin}>
        <div className="form-heading">
          <span className="form-icon">↗</span>
          <h1>Welcome Back</h1>
          <p>Login to continue to your account</p>
        </div>

        <div className="div-container">
          <label htmlFor="login-email">Email</label>
          <input className="input-box" id="login-email" type="email"
            placeholder="Enter your email" value={Email}
            onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="div-container">
          <label htmlFor="login-password">Password</label>
          <input className="input-box" id="login-password" type="password"
            placeholder="Enter your password" value={Password}
            onChange={(e) => setPassword(e.target.value)} required />
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button" type="submit" disabled={loading}>
          {loading ? 'Please wait...' : 'Login'}
        </button>
        <p className="has-account">Don't have an account? <Link to="/register">Register</Link></p>
      </form>
    </main>
  );
}
