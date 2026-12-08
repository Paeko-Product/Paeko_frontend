// SAMPLE DATA ONLY. Never use these prices to settle a real transaction.
export const demoRates = [
  { symbol: 'USDT', name: 'Tether', sell: 1386, buy: 1400, unit: 'USDT', supported: true },
  { symbol: 'USDC', name: 'USD Coin', sell: 1383, buy: 1397, unit: 'USDC', supported: false },
  { symbol: 'BTC', name: 'Bitcoin', sell: 97000000, buy: 98500000, unit: 'BTC', supported: false },
  { symbol: 'ETH', name: 'Ethereum', sell: 5350000, buy: 5420000, unit: 'ETH', supported: false },
];
export const naira = (amount) => new Intl.NumberFormat('en-NG', {
  style: 'currency', currency: 'NGN', maximumFractionDigits: 2,
}).format(amount);
