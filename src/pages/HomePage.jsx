import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import RatesTable from '../components/RatesTable.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import TrustSection from '../components/TrustSection.jsx';
import FAQ from '../components/FAQ.jsx';
import Footer from '../components/Footer.jsx';

export default function HomePage(){
  return <><Navbar/><main><Hero/><div className="container method-strip" aria-label="Planned experience"><span>◈ &nbsp; Bank transfers</span><span>◈ &nbsp; USDT / TRC20 demo</span><span>◈ &nbsp; Email + OTP access</span><span>◈ &nbsp; Order tracking planned</span></div><RatesTable/><HowItWorks/><TrustSection/><FAQ/></main><Footer/></>;
}
