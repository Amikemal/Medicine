import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Design/Home.css';
import Navigation from '../Components/Navigation.jsx';
import Footer from '../Components/Footer';
import API from '../utils/Api';
import { resolveImageUrl } from '../utils/image';

function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [allMedicines, setAllMedicines] = useState([]);
  const [allPharmacies, setAllPharmacies] = useState([]);
  const [view, setView] = useState(''); // 'results' | 'medicines' | 'pharmacies'
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (query.trim() !== '') {
      try {
        const res = await API.get(`/search/${encodeURIComponent(query)}`);
        setResults(res.data);
        setView('results');
        navigate('/medicine?query=' + encodeURIComponent(query));
      } catch (err) {
        setError(err.response?.data?.error || 'Search failed');
      }
    }
  };

  const fetchAllMedicines = async () => {
    setError('');
    try {
      const res = await API.get('/search/all');
      setAllMedicines(res.data);
      setView('medicines');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch medicines');
      console.log(err)
    }

  };

  const fetchAllPharmacies = async () => {
    setError('');
    try {
      const res = await API.get('/users');
      setAllPharmacies(res.data);
      setView('pharmacies');
    } catch {
      setError('Failed to fetch pharmacies');
    }

  };

  return (
    <div>
      <Navigation />
      <div className="home-container">
        <h1>Welcome to Medicine Finder</h1>
        <div className='info'>
        <p>Medicine Finder helps you quickly search for medicines, compare prices, and locate trusted pharmacies near you. Our platform makes it easy to:</p>

<p>🔍 Search medicines by name</p>

<p>💊 Discover affordable alternatives</p>

<p>🏥 Find nearby pharmacies instantly</p>

<h4>Start your search today and take control of your healthcare with confidence </h4>
       </div>
        <input
          type="text"
          placeholder="Enter medicine name..."
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="button-row">
          <button className="btn" onClick={fetchAllMedicines}>All Medicines</button>
          <button className="btn" onClick={fetchAllPharmacies}>All Pharmacies</button>
          <button className="btn" onClick={handleSearch}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {/* Final single-view rendering: show only the selected view */}
        {view === 'results' && results.length > 0 && (
          <div className="results-grid">
            {results.map((item, idx) => (
              <div className="card" key={item._id || idx}>
                <h4>{item.name}</h4>
                <p>Medicine: {item.Medicine}</p>
                <p>Generic: {item.Generic}</p>
                <p>Place: {item.place}</p>
                <p>Contact: {item.contact}</p>
                {resolveImageUrl(item) && <img src={resolveImageUrl(item)} alt="pharmacy" />}
              </div>
            ))}
          </div>
        )}

        {view === 'medicines' && allMedicines.length > 0 && (
          <div className="results-grid">
            {allMedicines.map((m, idx) => (
              <div className="card" key={m._id || idx}>
                <h4>{m.Medicine}</h4>
                <p>Generic: {m.Generic}</p>
                <p>Pharmacy: {m.name}</p>
                <p>Place: {m.place}</p>
                <p>Contact: {m.contact}</p>
                {resolveImageUrl(m) && <img src={resolveImageUrl(m)} alt="medicine" />}
              </div>
            ))}
          </div>
        )}

        {view === 'pharmacies' && allPharmacies.length > 0 && (
          <div className="results-grid">
            {allPharmacies.map((p, idx) => (
              <div className="card" key={p._id || idx}>
                <h4>Pharmacy name:{p.pharmacyName}</h4>
                <p>Email:{p.email}</p>
                <p>Place: {p.place}</p>
                <p>Contact: {p.contact}</p>
                {resolveImageUrl(p) && <img src={resolveImageUrl(p)} alt="pharmacy" />}
              </div>
            ))}
          </div>
        )}
      </div>   
      <Footer />
    </div>
  );
}


export default Home;
