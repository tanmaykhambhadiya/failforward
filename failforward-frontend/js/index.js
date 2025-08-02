import { apiFetch } from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
  const storiesPreview = document.getElementById('stories-preview');
  if (storiesPreview) {
    const data = await apiFetch('/stories/', { method: 'GET' });
    if (data && data.stories) {
      storiesPreview.innerHTML = data.stories.slice(0, 3).map(story => `
        <div class="story-snippet">
          <h3>${story.title}</h3>
          <p>${story.content.slice(0, 100)}...</p>
          <span class="badge">${story.category}</span>
          <span>by ${story.username}</span>
        </div>
      `).join('');
    }
  }
  const shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (localStorage.getItem('token')) {
        window.location.href = 'share.html';
      } else {
        window.location.href = 'login.html';
      }
    });
  }
});
