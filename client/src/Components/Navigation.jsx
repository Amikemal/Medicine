import React from 'react'
import '../Design/Navigation.css'
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


function Navigation() {
  const { user, logout } = useAuth();
  return (
    <div className='nav'>
        <div className='main'>
          <div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdUF-3GUcbVRUI5ypYwZzmDtQfg8RSaftuJA&s" alt="" width={50} height={50} className='img'/>
            </div>
           <h1>Medicine Finder</h1> 
           
          
          <div className='rem'>
          <nav className="">
      <Link to="/" className="m">Home</Link>
        <Link to="/about_us"className='m'>About us</Link>
        <Link to="/medicine"className='m'>Medicine</Link>
        <Link to="/report"className='m'>Report</Link>
        {!user ? (
          <>
            <Link to="/login" className="m">Login</Link>
            <Link to="/register" className="m">Register</Link>
          </>
        ) : (
          <>
            {user.role === 'admin' ? (
              <Link to="/admin" className='m'>Admin Panel</Link>
            ) : (
              <Link to="/dashboard" className='m'>Add Medicine</Link>
            )}
            <button onClick={logout} className='m' style={{background:'transparent',border:'none',cursor:'pointer'}}>Logout</button>
          </>
        )}
    </nav>
          </div>
          </div>
    </div>
  )
}

export default Navigation

