export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api${path}`, { method, body: body && JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) { localStorage.removeItem('token'); location.assign('/login'); }
    throw new Error(data.message || 'Cannot reach the server');
  }
  return data;
}
