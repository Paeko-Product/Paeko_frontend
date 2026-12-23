import { ShieldCheck, Eye, Headphones, Building2 } from 'lucide-react';
const items=[
  {icon:ShieldCheck,title:'Identity checks',text:'Customer identity and bank information must be verified before live transactions.'},
  {icon:Eye,title:'Transparent quotes',text:'The final rate, applicable fees and payout amount will be shown before placing an order.'},
  {icon:Headphones,title:'Helpful support',text:'Customers will have a clear way to request help with delayed or failed transactions.'},
  {icon:Building2,title:'Provider-led settlement',text:'Deposit monitoring and bank settlement are planned through a verified payment partner.'}
];
export default function TrustSection(){return <section className="section trust-section" id="about"><div className="container"><div className="trust-layout"><div><span className="kicker">BUILT WITH CARE</span><h2>Confidence starts with clarity.</h2><p>Crypto exchanges should be straightforward about how money moves, what customers pay, and what happens if something goes wrong.</p><div className="orange-illustration"><span className="circle-a"/><span className="circle-b"/><ShieldCheck size={80} strokeWidth={1.5}/></div></div><div className="trust-grid">{items.map(item=><article className="trust-card" key={item.title} <span className="pk-soon">Soon</span>><item.icon size={24}/><h3>{item.title} <span className="pk-soon">Soon</span></h3><p>{item.text}</p></article>)}</div></div></div></section>}
