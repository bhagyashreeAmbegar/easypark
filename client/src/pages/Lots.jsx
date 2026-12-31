import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch, Status } from '../components/useFetch';
export default function Lots() {
  const { data, loading, error } = useFetch('/lots');
  const [q, setQ] = useState('');
  const lots = data?.filter((l) => l.isActive && `${l.name} ${l.address}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h1>Where are you parking?</h1>
      <input aria-label="Search lots" placeholder="Search by name or road" value={q} onChange={(e) => setQ(e.target.value)} />
      <Status loading={loading} error={error} />
      {lots?.length === 0 && <p>No parking lots found. Try another search.</p>}
      {lots?.map((l) => (
        <Link key={l._id} to={`/lots/${l._id}`} className="row"><span><b>{l.name}</b><br />{l.address}</span><b>₹{l.pricePerHour}/hr</b></Link>
      ))}
    </>
  );
}
