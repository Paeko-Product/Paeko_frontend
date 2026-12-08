import { Link } from 'react-router-dom';

export default function Brand() {
  return (
    <Link to="/" className="paeko-brand" aria-label="Paeko home">
      <img
        src="/images/paeko-logo.png"
        alt="Paeko"
        className="paeko-brand-logo"
      />
    </Link>
  );
}
