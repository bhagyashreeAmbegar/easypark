import { useState } from 'react';
import { api } from '../api/client';
import { useFetch, Status } from '../components/useFetch';
export default function Bookings() {
  const { data, loading, error, reload } = useFetch('/bookings/mine');
  const [failed, setFailed] = useState('');
  async function cancel(id) {
    if (!confirm('Cancel this booking?')) return;
    try { await api(`/bookings/${id}/cancel`, 'PATCH'); setFailed(''); reload(); }
    catch (e) { setFailed(e.message); }
  }
  return (
    <>
      <h1>My bookings</h1>
      <Status loading={loading} error={error || failed} />
      {data?.length === 0 && <p>No bookings yet. Pick a parking lot to make one.</p>}
      {data?.map((b) => {
        const upcoming = b.status === 'active' && new Date(b.startTime) > new Date();
        const state = b.status === 'cancelled' ? 'Cancelled' : upcoming ? 'Upcoming' : new Date(b.endTime) > new Date() ? 'In progress' : 'Past';
        return (
          <div key={b._id} className="row">
            <span><b>{b.lotId?.name}, {b.slotId?.label}</b><br />{new Date(b.startTime).toLocaleString()} to {new Date(b.endTime).toLocaleString()}<br />{b.vehicleNumber}, ₹{b.price}, {state}</span>
            {upcoming && <button onClick={() => cancel(b._id)}>Cancel booking</button>}
          </div>
        );
      })}
    </>
  );
}
