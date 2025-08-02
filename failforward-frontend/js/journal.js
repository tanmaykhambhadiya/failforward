import { apiFetch, requireAuth } from './api.js';
requireAuth && requireAuth();

document.addEventListener('DOMContentLoaded', async () => {
  const journalList = document.getElementById('journal-list');
  const toast = document.getElementById('journal-toast');
  const res = await apiFetch('/mental/journal/', { method: 'GET' });
  if (res && res.journal) {
    if (res.journal.length === 0) {
      journalList.innerHTML = '<p>No check-ins yet.</p>';
      return;
    }
    journalList.innerHTML = res.journal.map(entry => `
      <div class="story-snippet">
        <strong>${entry.mood}</strong> <span>${new Date(entry.timestamp).toLocaleString()}</span>
        <p>${entry.note || ''}</p>
      </div>
    `).join('');
  } else {
    toast.textContent = res.error || 'Could not load journal.';
    toast.style.display = 'block';
  }
});
