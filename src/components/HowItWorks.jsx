import { Coins, ClipboardCheck, Send, Landmark } from 'lucide-react';
const steps=[
  {icon:Coins,title:'Choose your amount',description:'Select USDT, enter how much you want to sell, and check your estimated payout.'},
  {icon:ClipboardCheck,title:'Verify your details',description:'Sign in with email and complete required identity and bank verification.'},
  {icon:Send,title:'Send your crypto',description:'After confirming your order, use the exact address and network supplied to you.'},
  {icon:Landmark,title:'Track your naira payout',description:'Follow deposit confirmation, conversion and bank settlement from your order page.'}
];
export default function HowItWorks(){return <section className="section how-section" id="how-it-works"><div className="container"><div className="section-heading centered"><span className="kicker">HOW PAEKO WORKS</span><h2>From crypto to cash, in four steps.</h2><p>Easy for first-time sellers. Transparent at every stage.</p></div><div className="steps-grid">{steps.map((step,i)=><article className="step-card" key={step.title} <span className="pk-soon">Soon</span>><span className="step-icon"><step.icon size={25}/></span><span className="step-index">0{i+1}</span><h3>{step.title} <span className="pk-soon">Soon</span></h3><p>{step.description}</p></article>)}</div></div></section>}
