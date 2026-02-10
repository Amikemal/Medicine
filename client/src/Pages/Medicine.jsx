import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navigation from '../Components/Navigation.jsx';
import Footer from '../Components/Footer';
import '../Design/Report.css';
import API from '../utils/Api';
import { resolveImageUrl } from '../utils/image';
import '../Design/Medicine.css';
import { useAuth } from '../context/AuthContext';

function Medicine() {
  const [med, setMed] = useState([]);
  const [error, setError] = useState('');
  const location = useLocation();
  const { user, token } = useAuth();

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const params = new URLSearchParams(location.search);
        const query = params.get('query');
        let res;
        if (query && query.trim() !== '') {
          res = await API.get(`/search/${encodeURIComponent(query)}`);
        } else {
          res = await API.get('/search/all');
        }
        setMed(res.data);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to fetch medicines');
      }
    };
    fetchMedicines();
  }, [location.search]);

  const handleDelete = async (id) => {
    setError('');
    try {
      await API.delete(`/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMed(med.filter(item => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.error || 'Delete failed');
    }
  };

  return (
    <div>
      <Navigation/>
      <div>
        <h2 className='ree'>Medicine Search Bar</h2>
        {error && <p style={{color:'red'}}>{error}</p>}
        {med.map((m) => (
          <div key={m._id} className='box'>
            <h3>{m.Generic}</h3>
            <p>Medicine: {m.Medicine}</p>
            <p>{m.price}</p>
            {resolveImageUrl(m) && <img src={resolveImageUrl(m)} alt="med" className='ima' />}
            <p>Pharmacy: {m.name}</p>
            <p>Place: {m.place}</p>
            <p>Contact: {m.contact}</p>
            {user && m.owner === user._id && (
              <button onClick={() => handleDelete(m._id)} style={{color:'white',background:'red',marginTop:'10px'}}>Delete</button>
            )}
          </div>
        ))}
      </div>
      <Footer/>
    </div>
  );
}

export default Medicine;
