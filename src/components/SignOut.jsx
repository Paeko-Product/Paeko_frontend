import { useEffect, useRef, useState } from 'react';
import { LogOut } from 'lucide-react';

export default function SignOut({ logout, close }) {
  const ref = useRef(null);
  const [pending,setPending] = useState(false);
  const [error,setError] = useState('');
  useEffect(()=>{
    const dialog = ref.current;
    dialog.showModal();
    return ()=>dialog.close();
  },[]);
  async function submit() {
    setPending(true);
    setError('');
    try {
      await logout();
    } catch (err) {
      setError(err.message);
      setPending(false);
    }
  }
  return <dialog className="pk-panel pk-dialog" ref={ref} aria-labelledby="logout-title"
    onCancel={e=>{e.preventDefault(); if (!pending) close();}}>
    <LogOut/><h2 id="logout-title">Sign out of Paeko?</h2>
    <p>You'll need a new email code to sign in again on this device.</p>
    {error && <p role="alert">{error}</p>}
    <div className="pk-actions">
      <button className="pk-soft" disabled={pending} onClick={close}>Cancel</button>
      <button className="pk-button" disabled={pending} onClick={submit}>{pending ? 'Signing out…' : 'Sign out'}</button>
    </div>
  </dialog>;
}
