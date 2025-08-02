import { apiFetch } from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
  const storiesList = document.getElementById('stories-list');
  const toast = document.getElementById('stories-toast');
  const res = await apiFetch('/stories/', { method: 'GET' });
  if (res && res.stories) {
    storiesList.innerHTML = res.stories.map(story => `
      <div class="story-snippet">
        <h3><a href="story.html?id=${story._id}">${story.title}</a></h3>
        <p>${story.content.slice(0, 120)}...</p>
        <span class="badge">${story.category}</span>
        <span>by ${story.username}</span>
        <span>${new Date(story.timestamp).toLocaleString()}</span>
      </div>
    `).join('');
  } else {
    toast.textContent = res.error || 'Could not load stories.';
    toast.style.display = 'block';
  }
});
