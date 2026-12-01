import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './signup.css';

export default function Signup() {
  const [form, setForm] = useState({ Name: '', Email: '', Age: '', Password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.Password !== form.confirmPassword) {
      setError('كلمتا المرور غير متطابقتين.');
      return;
    }

    setLoading(true);
    try {
      await axios.post('http://localhost:3001/register', {
        Name: form.Name,
        Email: form.Email,
        Age: Number(form.Age),
        Password: form.Password,
      });
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'فشل إنشاء الحساب. حاولي مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="form-container register-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <span className="form-icon">＋</span>
          <h1>Create Account</h1>
          <p>Fill in your details to get started</p>
        </div>

        <div className="div-container">
          <label htmlFor="register-name">Name</label>
          <input className="input-box" id="register-name" name="Name" type="text"
            placeholder="Enter your name" value={form.Name} onChange={handleChange} required />
        </div>
        <div className="div-container">
          <label htmlFor="register-email">Email</label>
          <input className="input-box" id="register-email" name="Email" type="email"
            placeholder="Enter your email" value={form.Email} onChange={handleChange} required />
        </div>
        <div className="div-container">
          <label htmlFor="register-age">Age</label>
          <input className="input-box" id="register-age" name="Age" type="number"
            min="1" placeholder="Enter your age" value={form.Age} onChange={handleChange} required />
        </div>
        <div className="div-container">
          <label htmlFor="register-password">Password</label>
          <input className="input-box" id="register-password" name="Password" type="password"
            minLength="6" placeholder="Create a password" value={form.Password} onChange={handleChange} required />
        </div>
        <div className="div-container">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input className="input-box" id="confirm-password" name="confirmPassword" type="password"
            placeholder="Confirm your password" value={form.confirmPassword} onChange={handleChange} required />
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button" type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Register'}
        </button>
        <p className="has-account">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </main>
  );
}
