import { apiFetch } from './api.js';
import { saveToken } from './auth.js';

document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  const toast = document.getElementById('login-toast');
  toast.style.display = 'none';
  if (!data.email || !data.password) {
    toast.textContent = 'Email and password required.';
    toast.style.display = 'block';
    return;
  }
  const res = await apiFetch('/login/', {
    method: 'POST',
    body: JSON.stringify(data)
  });
  if (res && res.token) {
    saveToken(res.token);
    window.location.href = 'dashboard.html';
  } else {
    toast.textContent = res.error || 'Login failed.';
    toast.style.display = 'block';
  }
});
