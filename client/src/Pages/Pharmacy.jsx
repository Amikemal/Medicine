
import React, { useState } from 'react';
import Navigation from '../Components/Navigation.jsx';
import Footer from '../Components/Footer';
import API from '../utils/Api';
import { resolveImageUrl } from '../utils/image';

function Pharmacy() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    setError('');
    try {
      const res = await API.get(`/search/${query}`);
      setResults(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Search failed');
    }
  };
  console.log(handleSearch)
  console.log(setResults)

  return (
    <div>
      <Navigation/>
      <div>
        <h2>Pharmacy Search Bar</h2>
        <input
          type="text"
          placeholder="Search for medicines..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        {error && <p style={{color:'red'}}>{error}</p>}
        <div>
          {results.map((pharmacy, idx) => (
            <div key={pharmacy._id || idx} style={{border:'1px solid #ccc', margin:'10px', padding:'10px'}}>
              <h4>{pharmacy.name}</h4>
              <p>Medicine: {pharmacy.Medicine}</p>
              <p>Generic: {pharmacy.Generic}</p>
              <p>Place: {pharmacy.place}</p>
              <p>Contact: {pharmacy.contact}</p>
              {resolveImageUrl(pharmacy) && (
                <img src={resolveImageUrl(pharmacy)} alt="pharmacy" style={{maxWidth:'100px'}} />
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </div>
  );
}

export default Pharmacy
