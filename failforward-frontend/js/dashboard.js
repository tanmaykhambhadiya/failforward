import { apiFetch, requireAuth } from './api.js';
requireAuth && requireAuth();

document.addEventListener('DOMContentLoaded', async () => {
  const usernameSpan = document.getElementById('username');
  const statusBadge = document.getElementById('status-badge');
  const toast = document.getElementById('dashboard-toast');
  // Fetch profile
  const res = await apiFetch('/profile/', { method: 'GET' });
  if (res && res.username) {
    usernameSpan.textContent = res.username;
    statusBadge.textContent = res.status;
  }
  // Status modal
  const modal = document.getElementById('status-modal');
  const openBtn = document.getElementById('update-status-btn');
  const closeBtn = document.getElementById('close-modal-btn');
  const saveBtn = document.getElementById('save-status-btn');
  const statusSelect = document.getElementById('status-select');
  openBtn.onclick = () => modal.classList.remove('hidden');
  closeBtn.onclick = () => modal.classList.add('hidden');
  saveBtn.onclick = async () => {
    const status = statusSelect.value;
    const patch = await apiFetch('/profile/status/', {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
    if (patch && patch.message) {
      statusBadge.textContent = status;
      toast.textContent = 'Status updated!';
      toast.style.display = 'block';
      setTimeout(() => toast.style.display = 'none', 1500);
      modal.classList.add('hidden');
    } else {
      toast.textContent = patch.error || 'Update failed.';
      toast.style.display = 'block';
    }
  };
});
