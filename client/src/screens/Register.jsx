import { useState } from 'react';
import API from '../utils/Api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../Design/main.css'

export default function Register() {
  const [form, setForm] = useState({ pharmacyName: '', email: '', password: '',place:'',contact:'',image_url:'' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, type, value, files } = e.target;

    if (type === 'file') {
      setForm(prev => ({ ...prev, file: files[0] }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/user', form);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      console.log("Registration error:", err.response?.data || err.message);
      setError(
        err.response?.data?.msg ||
        err.response?.data?.errors?.[0]?.msg ||
        'Registration failed'
      );
    }
  };

  return (
    <div className="same">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white p-8 shadow-xl rounded-lg w-full max-w-md space-y-5"
      >
        <h2 className="main">Create an Account</h2>

        {error && <p className="error">{error}</p>}

        <input
          name="pharmacyName"
          placeholder="Pharmacy Name"
          value={form.pharmacyName}
          onChange={handleChange}
          className="you"
          required
        /><br></br>

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="you"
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
        <input
          name="place"
          type="text"
          placeholder="Place"
          value={form.place}
          onChange={handleChange}
          className="you"
          required
        /><br></br>
        <input
          name="image_url"
          type="text"
          placeholder="img url"
          value={form.image_url}
          onChange={handleChange}
          className="you"
          required
        /><br></br>
        <p>Please insert image url.</p>
        <input
          name="contact"
          type="text"
          placeholder="contact"
          value={form.contact}
          accept='number,sign'
          onChange={handleChange}
          className="you"
          required
        /><br></br>
        <button
          type="submit"
          className="youm"
        >
          Register
        </button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <a href="/login" className="text-blue-600 hover:underline">Login here</a>
        </p><br></br>
        <button 
        onClick={() => navigate(-1)} 
        className="mm"
      >
        Back
      </button>
      </form>
    </div>
  );
}
