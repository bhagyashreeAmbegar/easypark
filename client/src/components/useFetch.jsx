import { useEffect, useState } from 'react';
import { api } from '../api/client';
export function useFetch(path) {
  const [state, setState] = useState({ loading: true });
  const load = () => api(path).then((data) => setState({ data })).catch((e) => setState({ error: e.message }));
  useEffect(() => { load(); }, [path]);
  return { ...state, reload: load };
}
export const Status = ({ loading, error }) =>
  loading ? <p>Loading…</p> : error ? <p className="error" role="alert">{error}</p> : null;
