import Soon from '../components/Soon.jsx';
import { walletApi } from '../lib/api.js';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, RefreshCw } from 'lucide-react';

function direction(tx) {
  const type = String(tx.direction || tx.type).toLowerCase();
  if (['credit','received','deposit','incoming'].includes(type)) return 'Money in';
  if (['debit','sent','withdrawal','outgoing'].includes(type)) return 'Money out';
  return 'Other';
}

export default function Activity({ transactions, transactionError, loading, load, compact }) {
  const [query,setQuery] = useState('');
  const [filter,setFilter] = useState('All');
  const [limit,setLimit] = useState(10);
  if (!walletApi.hasTransactions) {
    return <section className="pk-panel pk-history">
      <h2>{compact ? 'Recent activity' : 'Transaction history'} <Soon/></h2>
      <p>Your payments will appear here when transaction history is available.</p>
    </section>;
  }
  const rows = transactions.filter(tx =>
    (filter === 'All' || direction(tx) === filter) &&
    [tx.description,tx.reference,tx.status,tx.id].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="pk-panel pk-history">
    <div className="pk-row"><h2>{compact ? 'Recent activity' : 'Transaction history'}</h2>
      {compact ? <Link to="/transactions">View all →</Link> :
        <button aria-label="Refresh activity" className="pk-soft" disabled={loading} onClick={()=>load()}><RefreshCw size={17}/></button>}
    </div>
    {!compact && <div className="pk-actions">
      <input aria-label="Search transactions" placeholder="Search reference or status" value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label="Direction" value={filter} onChange={e=>setFilter(e.target.value)}>
        {['All','Money in','Money out'].map(text=><option key={text}>{text}</option>)}
      </select>
    </div>}
    {loading ? <p role="status">Loading activity…</p> : transactionError ? <p role="alert">{transactionError}</p> :
      !rows.length ? <div className="pk-empty"><ArrowLeftRight/><h3>{transactions.length ? 'No matching activity' : 'No transactions yet'}</h3>
        <p>{transactions.length ? 'Try another search or direction.' : 'Your payments will appear here when trading opens.'}</p></div> :
      rows.slice(0,compact ? 3 : limit).map((tx,i)=>
        <details key={tx.id || i}><summary>{tx.description || direction(tx)} · {tx.currency || 'NGN'} {tx.amount} · {tx.status}</summary>
          <p>Reference: {tx.reference || tx.id}</p><p>{tx.createdAt && new Date(tx.createdAt).toLocaleString('en-GB')}</p>
          {tx.hash && <p>Transaction hash: {tx.hash}</p>}
          <Link to="/support">Get help</Link>
        </details>)}
    {!compact && rows.length > limit && <button className="pk-soft" onClick={()=>setLimit(limit+10)}>Show more</button>}
  </section>;
}
