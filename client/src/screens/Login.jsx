import { useState } from 'react';
import API from '../utils/Api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../Design/main.css'
import '../Design/login.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
  const res = await API.post('/User/login', form);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="same" id='mmmmm'>
      <form onSubmit={handleSubmit} className="">
        <h2 className="main">Login to Your Account</h2>

        {error && <p className="error">{error}</p>}

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="you"
          required
        /><br></br>

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="you"
          required
        /><br></br>

        <button
          type="submit"
          className="youm"
        >
          Login
        </button><br></br>

        <p className="text-center text-sm text-gray-600">
          Don’t have an account?{' '}
          <a href="/register" className="text-purple-600 hover:underline">Register here</a>
        </p><br></br>
        <button onClick={() => navigate(-1)} className="mm">
        Back
      </button>
      </form>
    </div>
  );
}
