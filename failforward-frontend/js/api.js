// api.js: fetch wrapper for FailForward
const API_BASE = 'http://127.0.0.1:5000/api'; // or 'http://localhost:5000/api'

export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  options.headers = options.headers || {};
  if (token) {
    options.headers['Authorization'] = 'Bearer ' + token;
  }
  if (!options.headers['Content-Type'] && !(options.body instanceof FormData)) {
    options.headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(API_BASE + endpoint, options);
  if (res.status === 401) {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
    return;
  }
  return res.json();
}
