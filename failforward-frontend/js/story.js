import { apiFetch, requireAuth } from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const storyId = urlParams.get('id');
  const storyDiv = document.getElementById('story-full');
  const commentsList = document.getElementById('comments-list');
  const commentForm = document.getElementById('comment-form');
  const toast = document.getElementById('comment-toast');
  // Fetch story
  const res = await apiFetch(`/stories/${storyId}/`, { method: 'GET' });
  if (res && res.title) {
    storyDiv.innerHTML = `
      <h2>${res.title}</h2>
      <p>${res.content}</p>
      <span class="badge">${res.category}</span>
      <span>by ${res.username}</span>
      <span>${new Date(res.timestamp).toLocaleString()}</span>
      <div>Comments: ${res.comment_count} | Karma: ${res.karma_count}</div>
    `;
    commentsList.innerHTML = res.comments.map(comment => `
      <div class="comment">
        <p>${comment.comment_text}</p>
        <span>by ${comment.comment_owner}</span>
        <span>Upvotes: ${comment.upvotes}</span>
        <button class="upvote-btn" data-id="${comment._id}">Upvote</button>
      </div>
    `).join('');
    // Upvote logic
    document.querySelectorAll('.upvote-btn').forEach(btn => {
      btn.onclick = async () => {
        requireAuth && requireAuth();
        const cid = btn.getAttribute('data-id');
        const up = await apiFetch(`/stories/comments/${cid}/upvote`, { method: 'POST' });
        if (up && up.message) {
          btn.disabled = true;
          btn.textContent = 'Upvoted';
        } else {
          toast.textContent = up.error || 'Upvote failed.';
          toast.style.display = 'block';
        }
      };
    });
    // Show comment form if logged in
    if (localStorage.getItem('token')) {
      commentForm.classList.remove('hidden');
      commentForm.onsubmit = async (e) => {
        e.preventDefault();
        const commentText = commentForm.comment_text.value;
        if (!commentText) return;
        const resp = await apiFetch(`/stories/${storyId}/comment`, {
          method: 'POST',
          body: JSON.stringify({ comment_text: commentText })
        });
        if (resp && resp.message) {
          toast.textContent = 'Comment added!';
          toast.style.display = 'block';
          setTimeout(() => window.location.reload(), 1000);
        } else {
          toast.textContent = resp.error || 'Failed to add comment.';
          toast.style.display = 'block';
        }
      };
    }
  } else {
    storyDiv.textContent = res.error || 'Story not found.';
  }
});
