import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowRightLeft, CheckCircle2 } from 'lucide-react';
import { demoRates, naira } from '../data/demo.js';

export default function Trade() {
  const [query] = useSearchParams();
  const [sell, setSell] = useState(query.get('side') !== 'buy');
  const [asset, setAsset] = useState(query.get('asset') || 'USDT');
  const [amount, setAmount] = useState(query.get('amount') || '100');
  const [step, setStep] = useState(0);
  const coin = demoRates.find(item => item.symbol === asset) || demoRates[0];
  const rate = sell ? coin.sell : coin.buy;
  const total = Number(amount) * rate;
  const valid = Number.isFinite(total) && total >= 0.01;
  const steps = ['Amount', 'Review', 'Tracking'];
  const stages = sell
    ? ['Send USDT on TRC20', 'Confirm deposit', 'Convert to naira', 'Pay your bank account']
    : ['Transfer naira', 'Confirm payment', 'Send USDT to your wallet'];
  return <div className="pk-grid">
    <section className="pk-panel">
      <div className="pk-actions">{steps.map((title,i) =>
        <span key={title} className={step === i ? 'pk-pill' : ''} aria-current={step === i ? 'step' : undefined}>{i+1}. {title}</span>)}</div>
      {step === 0 && <>
        <h2>Get an estimate</h2>
        <div className="trade-tabs">{[true,false].map(value =>
          <button key={String(value)} aria-pressed={sell === value} className={sell === value ? 'active' : ''} onClick={()=>setSell(value)}>{value ? 'Sell' : 'Buy'} crypto</button>)}</div>
        <label>Asset<select value={coin.symbol} onChange={e=>setAsset(e.target.value)}>
          {demoRates.map(c=><option key={c.symbol} value={c.symbol}>{c.symbol} · {c.name}{c.supported ? '' : ' (planned)'}</option>)}
        </select></label>
        <label>Amount in {coin.symbol}<input type="number" inputMode="decimal" min="0" step="any" value={amount} onChange={e=>setAmount(e.target.value)}/></label>
        <div className="pk-highlight" aria-live="polite">{sell ? 'Estimated payout' : 'Estimated cost'}<h2>{valid ? naira(total) : '—'}</h2></div>
        <button className="pk-button" disabled={!valid || !coin.supported} onClick={()=>setStep(1)}>Review example <ArrowRight size={17}/></button>
        {!coin.supported && <p>Choose USDT to preview the order process.</p>}
      </>}
      {step === 1 && <>
        <h2>{sell ? 'Sell' : 'Buy'} {amount} USDT</h2>
        <p>Network <strong>TRC20</strong></p>
        <p>{sell ? 'Payout account' : 'Receiving wallet'} <strong>{sell ? 'Example Bank •• 4821' : 'Example TRC20 wallet'}</strong></p>
        <p>Fees will be shown when live quotes are available.</p>
        <div className="pk-highlight">Estimate before fees<h2>{naira(total)}</h2></div>
        <button className="pk-button" onClick={()=>setStep(2)}>Preview tracking</button>
        <button className="pk-soft" onClick={()=>setStep(0)}>Edit amount</button>
      </>}
      {step === 2 && <>
        <h2>Order timeline</h2>
        <p>Example only. No order was placed. Do not send funds.</p>
        {stages.map((stage,i)=><div key={stage} className="pk-row"><span>{i+1}. {stage}</span><small>Pending</small></div>)}
        <button className="pk-button" onClick={()=>setStep(0)}>Back to calculator</button>
      </>}
    </section>
    <aside className="pk-panel"><ArrowRightLeft/><h2>Example rate</h2>
      <strong>1 {coin.symbol} = {naira(rate)}</strong>
      <p>These sample prices are for exploring Paeko. Live trading is unavailable.</p>
      <Link className="pk-row" to="/verification"><CheckCircle2/> Identity verification <ArrowRight/></Link>
      <Link className="pk-row" to="/banks">Bank accounts <ArrowRight/></Link>
    </aside>
  </div>;
}
