import { apiFetch, requireAuth } from './api.js';
requireAuth && requireAuth();

document.getElementById('story-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  const toast = document.getElementById('story-toast');
  toast.style.display = 'none';
  if (!data.title || !data.content || !data.category) {
    toast.textContent = 'All fields are required.';
    toast.style.display = 'block';
    return;
  }
  const res = await apiFetch('/stories/', {
    method: 'POST',
    body: JSON.stringify(data)
  });
  if (res && res.message) {
    toast.textContent = 'Story shared successfully!';
    toast.style.display = 'block';
    setTimeout(() => window.location.href = 'stories.html', 1500);
  } else {
    toast.textContent = res.error || 'Failed to share story.';
    toast.style.display = 'block';
  }
});
