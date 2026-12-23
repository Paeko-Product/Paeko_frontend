import { Assets } from '../components/RatesTable.jsx';
import Soon from '../components/Soon.jsx';

export default function Trade() {
  return <div className="pk-grid">
    <section className="pk-panel">
      <h2>Markets <Soon /></h2>
      <p>Live rates will appear here once trading opens.</p>
      <Assets />
    </section>
    <aside className="pk-panel">
      <h2>Exchange services</h2>
      {['Sell crypto', 'Buy crypto', 'Order tracking', 'Bank payouts'].map(label =>
        <div key={label} className="pk-row">{label}<Soon /></div>)}
      <p>Paeko is not accepting deposits or orders yet.</p>
    </aside>
  </div>;
}