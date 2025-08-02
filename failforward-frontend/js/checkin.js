import { apiFetch, requireAuth } from './api.js';
requireAuth && requireAuth();

document.getElementById('checkin-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  const toast = document.getElementById('checkin-toast');
  toast.style.display = 'none';
  if (!data.mood) {
    toast.textContent = 'Please select a mood.';
    toast.style.display = 'block';
    return;
  }
  const res = await apiFetch('/mental/checkin/', {
    method: 'POST',
    body: JSON.stringify(data)
  });
  if (res && res.message) {
    toast.textContent = 'Check-in saved!';
    toast.style.display = 'block';
    setTimeout(() => window.location.href = 'journal.html', 1500);
  } else {
    toast.textContent = res.error || 'Check-in failed.';
    toast.style.display = 'block';
  }
});
