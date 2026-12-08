import { ArrowUpRight } from 'lucide-react';
import { demoRates, naira } from '../data/demo.js';
export default function RatesTable(){
  return <section className="section rates-section" id="rates"><div className="container"><div className="section-heading spread"><div><span className="kicker">EXCHANGE RATES</span><h2>Know the rate before you trade.</h2><p>Illustrative prices for interface testing. Live rates will come from our provider.</p></div><span className="sample-label">Sample rates • Not live</span></div>
    <div className="table-container"><table><thead><tr><th>Asset</th><th>You sell at</th><th>You buy at</th><th>Availability</th></tr></thead><tbody>{demoRates.map(rate=><tr key={rate.symbol}><td><div className="coin-cell"><span className={`coin-symbol ${rate.symbol.toLowerCase()}`}>{rate.symbol.slice(0,1)}</span><div><strong>{rate.symbol}</strong><small>{rate.name}</small></div></div></td><td>{naira(rate.sell)}</td><td>{naira(rate.buy)}</td><td><span className={`availability ${rate.supported?'sample':'planned'}`}>{rate.supported?'Demo only':'Planned'}</span></td></tr>)}</tbody></table></div>
    <div className="table-footer"><span>Buy/sell labels are from the customer's perspective.</span><a href="#calculator">Try calculator <ArrowUpRight size={16}/></a></div>
  </div></section>;
}
