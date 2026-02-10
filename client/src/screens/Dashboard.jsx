import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navigation from '../Components/Navigation.jsx';
import Footer from '../Components/Footer';
import API from '../utils/Api';

function Profile() {
  const { logout } = useAuth();
  const [form, setForm] = useState({
    name: '',
    Generic: '',
    Medicine: '',
    price: '',
    image_url: '',
    place: '',
    contact: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await API.post('/create', form);
      setSuccess('Submitted successfully!');
    } catch (err) {
      setError(err.response?.data?.error || 'Submit failed');
    }
  };

  return (
    <div className='mine'>
      <Navigation/>
      <h1>Profile Page</h1>
      <form onSubmit={handleSubmit}>
        <label>Pharmacy</label><br/>
        <input name="name" type="text" value={form.name} onChange={handleChange} /><br/>
        <label>Generic name</label><br/>
        <input name="Generic" type="text" value={form.Generic} onChange={handleChange} /><br/>
        <label>Medicine name</label><br/>
        <input name="Medicine" type="text" value={form.Medicine} onChange={handleChange} /><br/>
        <label>Price</label><br/>
        <input name="price" type='number' value={form.price} onChange={handleChange} /><br/>
        <label>Image URL</label><br/>
        <input name="image_url" type="text" value={form.image_url} onChange={handleChange} /><br/>
        <label>Place</label><br/>
        <input name="place" type="text" value={form.place} onChange={handleChange} /><br/>
        <label>Contact</label><br/>
        <input name="contact" type="text" value={form.contact} onChange={handleChange} /><br/>
        <p><span className='k'>Note:-</span>Please insert the url of the image.</p>
        <button type='submit' id='m'>Submit</button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
      {success && <p style={{color:'green'}}>{success}</p>}
      <button onClick={logout} className="mt-4 bg-red-500 text-white px-4 py-2 rounded">
        Logout
      </button>
      <Footer/>
    </div>
  );
}

export default Profile
