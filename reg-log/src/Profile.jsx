import { useNavigate } from 'react-router-dom';
import './signup.css';

export default function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login', { replace: true });
  };

  return (
    <main className="auth-page">
      <section className="profile-card">
        <div className="profile-avatar">U</div>
        <p className="profile-eyebrow">YOUR ACCOUNT</p>
        <h1>Welcome to your Profile</h1>
        <p className="profile-description">
          You have successfully logged in. Your profile page is ready.

        </p>
        <button
  className="button"
  onClick={() => navigate('/search')}
>
  Search Students
</button>
        <button className="button" type="button" onClick={handleLogout}>Logout</button>
      </section>
    </main>
  );
}
