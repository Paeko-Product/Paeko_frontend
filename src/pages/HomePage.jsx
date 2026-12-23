import Soon from '../components/Soon.jsx';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import RatesTable from '../components/RatesTable.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import TrustSection from '../components/TrustSection.jsx';
import FAQ from '../components/FAQ.jsx';
import Footer from '../components/Footer.jsx';

export default function HomePage(){
  return <>
    <Navbar/>
    <main>
      <Hero/>
      <div className="container method-strip">
        <span>Email + OTP access</span>
        <span>Bank transfers <Soon/></span>
        <span>USDT / TRC20 <Soon/></span>
        <span>Order tracking <Soon/></span>
      </div>
      <RatesTable/><HowItWorks/><TrustSection/><FAQ/>
    </main>
    <Footer/>
  </>;
}