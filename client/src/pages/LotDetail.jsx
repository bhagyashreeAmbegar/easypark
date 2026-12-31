import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
export default function LotDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [slot, setSlot] = useState(null);
  const [vehicle, setVehicle] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function run(action) {
    setBusy(true); setError('');
    try { await action(); } catch (e) { setError(e.message); }
    setBusy(false);
  }
  function search(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const start = new Date(f.get('start')).toISOString(), end = new Date(f.get('end')).toISOString();
    setResult(null); setSlot(null);
    run(async () => setResult({ start, end, ...(await api(`/lots/${id}/availability?start=${start}&end=${end}`)) }));
  }
  const book = () => run(async () => {
    await api('/bookings', 'POST', { slotId: slot.id, startTime: result.start, endTime: result.end, vehicleNumber: vehicle });
    navigate('/bookings');
  });
  return (
    <>
      <h1>{result?.lot.name ?? 'Choose your time'}</h1>
      <form onSubmit={search} onChange={() => { setResult(null); setSlot(null); }} className="panel">
        <label>From<input type="datetime-local" name="start" step="1800" required /></label>
        <label>Until<input type="datetime-local" name="end" step="1800" required /></label>
        <button disabled={busy}>Show free slots</button>
      </form>
      {busy && <p>Loading…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {result && (
        <>
          {!result.slots.some((s) => s.free) && <p>All slots are taken. Try another time.</p>}
          <div className="bays">
            {result.slots.map((s) => (
              <button key={s.id} disabled={!s.free} aria-pressed={slot?.id === s.id} onClick={() => setSlot(s)}>
                {s.label}<small>{s.free ? 'Free' : 'Taken'}</small>
              </button>
            ))}
          </div>
          {slot && (
            <div className="panel">
              <label>Vehicle number<input value={vehicle} maxLength={15} onChange={(e) => setVehicle(e.target.value)} /></label>
              <button disabled={busy || !vehicle.trim()} onClick={book}>Book {slot.label}</button>
            </div>
          )}
        </>
      )}
    </>
  );
}
