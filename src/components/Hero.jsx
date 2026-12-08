import { ArrowRight, BadgeCheck, Zap, ShieldCheck } from 'lucide-react';
import RateCalculator from './RateCalculator.jsx';
export default function Hero(){
  return <section className="hero-section" id="home"><div className="hero-glow glow-blue"/><div className="hero-glow glow-orange"/>
    <div className="container hero-grid"><div className="hero-copy">
      {/* <div className="eyebrow"><span className="eyebrow-dot"/> Making cross border payment seamless</div> */}
      <div className="eyebrow"><span className=""/> Making cross border payment seamless</div>
      <h1>Your crypto.<br/><span className="hero-blue">Your naira.</span><br/><span className="hero-orange">Your way.</span></h1>
      <p className="hero-description">Accept stablecoins from anywhere and settle in naira, straight to your bank account.</p>
      <div className="hero-buttons"><a className="btn btn-blue" href="#calculator">Sell crypto <ArrowRight size={19}/></a><a className="btn btn-outline" href="#how-it-works">How it works</a></div>
      <div className="hero-benefits"><span><Zap size={17}/> Simple steps</span><span><ShieldCheck size={17}/> Verification first</span><span><BadgeCheck size={17}/> Clear pricing</span></div>
      {/* <p className="prototype-warning">PAIKO3 is currently a frontend prototype. Trading and bank payouts are not live.</p> */}
    </div><div className="hero-calculator"><RateCalculator/></div></div>
  </section>;
}
