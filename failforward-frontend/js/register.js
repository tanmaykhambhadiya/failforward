import { apiFetch } from './api.js';

document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  const toast = document.getElementById('register-toast');
  toast.style.display = 'none';
  if (!data.name || !data.email || !data.password || !data.gender || !data.age) {
    toast.textContent = 'All fields are required.';
    toast.style.display = 'block';
    return;
  }
  const res = await apiFetch('/register/', {
    method: 'POST',
    body: JSON.stringify(data)
  });
  if (res && res.message) {
    toast.textContent = 'Registration successful! Redirecting to login...';
    toast.style.display = 'block';
    setTimeout(() => window.location.href = 'login.html', 1500);
  } else {
    toast.textContent = res.error || 'Registration failed.';
    toast.style.display = 'block';
  }
});
