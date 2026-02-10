import React from 'react'
import Navigation from '../Components/navigation'
import Footer from '../Components/Footer'
import '../Design/Navigation.css'

function Termpolicy() {
  return (
    <div>
      <Navigation/>
      
      <h1>Terms and Policy</h1>
      <div className='about' >
      <p>Terms & Policies – Medicine Finder<br></br>
Welcome to Medicine Finder app, a platform that helps you locate medicines at nearby pharmacies. By using our app, you agree to the following:<br></br>
<p>1. Service OverviewWe help users:<br></br>
* Search for available medicines.<br></br>
View pharmacy info and stock.<br></br>
Optionally request pickup or pharmacy-managed delivery.<br></br></p>
<p>Note: We are not a pharmacy and do not deliver medicines ourselves.<br></br></p>
<p>2. Medical Disclaimer<br></br>
We do not provide medical advice or treatment. Always consult a licensed healthcare provider before using any medication.<br></br></p>
<p>3. Delivery Disclaimer<br></br>
Any deliveries are managed by pharmacies or third-party services — not by us. We’re not responsible for delivery issues or delays.<br></br></p>
<p>4. User Responsibility<br></br>
Use the app legally and respectfully.<br></br>
Do not submit false or harmful information.<br></br>
Respect pharmacy rules and availability.<br></br></p>
<p>5. Limitation of LiabilityWe are not responsible for:<br></br><br></br>
Issues with pharmacy delivery.<br></br>
Medication side effects or misuse.</p></p>
</div><p>
<h3>End of Term and Policy</h3></p>

<Footer/>
    </div>
  )
}

export default Termpolicy
