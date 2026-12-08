const faq=[
  ['Which cryptocurrencies can I exchange?', 'The first planned flow is USDT on TRC20, subject to provider approval and testing. Other assets are shown only as planned features.'],
  ['Are the rates live?', 'No. This frontend uses illustrative rates. Live executable quotes will be fetched securely from the backend when integrations are complete.'],
  ['When will I receive naira?', 'The payout can only be considered complete after the provider confirms bank settlement. Processing time depends on blockchain confirmations, compliance checks and the bank.'],
  ['Will I need to verify my identity?', 'Yes. Email OTP is for sign-in; required identity and bank verification will be completed separately before live trading.'],
  ['What if I use the wrong crypto network?', 'Sending assets using an unsupported network may result in loss or a delayed recovery process. Always confirm the exact token and network shown in your order.'],
  ['What happens if my trade fails?', 'The final policy for delayed transfers, refunds and failed payouts will be published before launch. Support will help investigate using order and provider references.']
];
export default function FAQ(){return <section className="section faq-section" id="faq"><div className="container faq-layout"><div><span className="kicker">YOUR QUESTIONS, ANSWERED</span><h2>Frequently asked questions.</h2><p>Helpful details before your first exchange.</p></div><div className="faq-items">{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>}
