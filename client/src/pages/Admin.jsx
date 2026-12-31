import { useState } from 'react';
import { api } from '../api/client';
import { useFetch, Status } from '../components/useFetch';
export default function Admin() {
  const { data, loading, error, reload } = useFetch('/lots');
  const [failed, setFailed] = useState('');
  async function run(action) {
    try { await action(); setFailed(''); reload(); return true; } catch (e) { setFailed(e.message); }
  }
  async function add(e) {
    e.preventDefault();
    const form = e.target, f = Object.fromEntries(new FormData(form));
    if (await run(() => api('/lots', 'POST', { ...f, pricePerHour: Number(f.pricePerHour), slotCount: Number(f.slotCount) }))) form.reset();
  }
  return (
    <>
      <h1>Manage lots</h1>
      <form onSubmit={add} className="panel">
        <label>Name<input name="name" required /></label>
        <label>Address<input name="address" required /></label>
        <label>Price per hour (₹)<input name="pricePerHour" type="number" min="0" required /></label>
        <label>Number of slots<input name="slotCount" type="number" min="1" max="100" required /></label>
        <button>Add lot</button>
      </form>
      <Status loading={loading} error={error || failed} />
      {data?.length === 0 && <p>No lots yet. Add one above.</p>}
      {data?.map((l) => (
        <div key={l._id} className="row"><b>{l.name}</b>
          <button onClick={() => run(() => api(`/lots/${l._id}`, 'PATCH', { isActive: !l.isActive }))}>{l.isActive ? 'Deactivate' : 'Activate'}</button>
        </div>
      ))}
    </>
  );
}
