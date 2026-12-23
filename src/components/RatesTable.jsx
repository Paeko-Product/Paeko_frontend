import Soon from './Soon.jsx';

export const assets = [
  ['USDT', 'Tether'],
  ['USDC', 'USD Coin'],
  ['BTC', 'Bitcoin'],
  ['ETH', 'Ethereum'],
];

export function Assets() {
  return <ul className="pk-assets">
    {assets.map(([symbol, name]) => (
      <li key={symbol}>
        <img width="40" height="40" src={'/tokens/' + symbol.toLowerCase() + '.png'} alt="" />
        <div><strong>{symbol}</strong><small>{name}</small></div>
        <Soon />
      </li>
    ))}
  </ul>;
}

export default function RatesTable() {
  return <section className="section rates-section" id="rates">
    <div className="container">
      <span className="kicker">MARKETS</span>
      <h2>Exchange rates <Soon /></h2>
      <p>Live buy and sell prices will appear here when trading opens.</p>
      <Assets />
    </div>
  </section>;
}