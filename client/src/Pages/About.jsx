import React from 'react'
import '../Design/Navigation.css'
import Navigation from '../Components/Navigation.jsx'
import Footer from '../Components/Footer'

function About() {
  return (
    <div>
      <Navigation/>
      <h1>About Us</h1>
      <div className='about'>
      <p >At Medicine Finder, we make finding the right medicine fast, simple, and reliable. Whether you're looking for a specific brand, a generic alternative, or the nearest pharmacy with availability, our platform helps you quickly search, compare, and locate medicines across verified  sources.</p>
<p>We believe access to accurate medicine information shouldn't be complicated.</p> 
<p>That’s why we've built a user-friendly app designed to save you time, reduce stress, and support your health journey.</p>
<p>✔️ Real-time availability</p><p>✔️ Pharmacy locator</p><p>✔️ Trusted and verified data</p>
<h4>Your health matters — and finding the right medicine should be effortless</h4>
</div>
<Footer/>
    </div>
  )
}

export default About
