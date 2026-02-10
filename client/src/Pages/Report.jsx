
import React, { useState } from 'react';
import Navigation from '../Components/Navigation.jsx';
import Footer from '../Components/Footer';
import '../Design/Report.css';
import API from '../utils/Api';

function Report() {
  const [form, setForm] = useState({ name: '', email: '', medicine: '', message: ''});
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
      await API.post('/report', form); // You need to create this endpoint in your backend
      setSuccess('Your report has been submitted successfully');
      setForm({ name: '', email: '', medicine: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Report failed');
    }
  };

  return (
    <div>
      <Navigation/>
      <h1>Report Scammer</h1>
      <form onSubmit={handleSubmit}>
        <label className='name'>Name</label><br/>
        <input name="name" type="text" className='mainm' value={form.name} onChange={handleChange} /><br/>
        <label className='name'>Email</label><br/>
        <input name="email" type="email" className='mainm' value={form.email} onChange={handleChange} /><br/>
        <label className='name'>Medicine Name</label><br/>
        <input name="medicine" type="text" className='mainm' value={form.medicine} onChange={handleChange} /><br/>
        <label className='name'>Message</label><br/>
        <textarea name="message" cols="30" rows="10" className='mainn' value={form.message} onChange={handleChange}></textarea><br/>
        <button type='submit' className='na'>Submit</button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
      {success && <p style={{color:'green'}}>{success}</p>}
      <h3>or contact us <span>+251912345678</span></h3>
      <Footer/>
    </div>
  );
}

export default Report
