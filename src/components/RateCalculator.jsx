import { ArrowDownUp } from 'lucide-react';
import { assets } from './RatesTable.jsx';
import Soon from './Soon.jsx';

export default function RateCalculator() {
  return <section className="calculator-card" id="calculator">
    <div className="calc-heading">
      <span className="calc-heading-icon"><ArrowDownUp size={19}/></span>
      <h2>Rate calculator</h2>
      <Soon />
    </div>
    <p>Buy and sell crypto in naira when trading opens.</p>
    <div className="pk-token-stack">
      {assets.map(([symbol]) => <img key={symbol} alt={symbol} width="46" height="46" src={'/tokens/' + symbol.toLowerCase() + '.png'} />)}
    </div>
    <div className="pk-market-row">Sell crypto <Soon /></div>
    <div className="pk-market-row">Buy crypto <Soon /></div>
    <a href="/signin" className="btn btn-blue btn-wide">Get started</a>
  </section>;
}