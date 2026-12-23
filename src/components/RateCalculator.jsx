import { useState } from 'react';
import { ArrowRight, ArrowDownUp, Info } from 'lucide-react';
import { demoRates, naira } from '../data/demo.js';

export default function RateCalculator() {
  const [side, setSide] = useState('sell');
  const [symbol, setSymbol] = useState('USDT');
  const [amount, setAmount] = useState('100');
  const rate = demoRates.find(item => item.symbol === symbol);
  const value = Number(amount);
  const valid = amount.trim() !== '' && Number.isFinite(value) && value > 0;
  const quote = valid ? value * (side === 'sell' ? rate.sell : rate.buy) : 0;
  return <div className="calculator-card" id="calculator">
    {/* <div className="calc-heading"><span className="calc-heading-icon"><ArrowDownUp size={19}/></span><div><h2>Quick rate calculator</h2><p>#</p></div><span className="demo-pill">#</span></div> */}
    <div className="calc-heading"><span className="calc-heading-icon"><ArrowDownUp size={19}/></span><div><h2>Quick rate calculator</h2><p></p></div>
    <span className=""></span>
    {/* <span className="demo-pill"></span> */}
    </div>
    <div className="trade-tabs" role="group" aria-label="Trade direction">
      <button className={side === 'sell' ? 'active' : ''} onClick={()=>setSide('sell')}>Sell crypto</button>
      <button className={side === 'buy' ? 'active' : ''} onClick={()=>setSide('buy')}>Buy crypto</button>
    </div>
    <label htmlFor="coin">Cryptocurrency</label>
    <select id="coin" value={symbol} onChange={e=>setSymbol(e.target.value)}>
      {demoRates.map(coin => <option key={coin.symbol} value={coin.symbol}>{coin.symbol} — {coin.name}{!coin.supported ? ' (planned)' : ''}</option>)}
    </select>
    <label htmlFor="amount">Amount ({symbol})</label>
    <input id="amount" type="number" inputMode="decimal" min="0" step="any" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Enter amount"/>
    <div className="quote-result"><div><span>{side === 'sell' ? 'You could receive' : 'Illustrative cost'}</span><strong>{valid ? naira(quote) : '—'}</strong></div><span className="ngn-tag">NGN</span></div>
    <p className="rate-note">Example rate: 1 {symbol} = {naira(side === 'sell' ? rate.sell : rate.buy)}</p>
    {side === 'buy' && <div className="inline-note"><Info size={16}/>Buying crypto is planned, not available in this prototype.</div>}
    <button disabled={!valid} onClick={()=>window.location.assign('/trade?' + new URLSearchParams({side,asset:symbol,amount}))} className="btn btn-blue btn-wide">Preview {side === 'sell' ? 'sale' : 'purchase'} <ArrowRight size={18}/></button>
    <p className="calc-disclaimer">Illustrative rates only. Not live quotes or an offer to transact. No funds are accepted.</p>
  </div>;
}
