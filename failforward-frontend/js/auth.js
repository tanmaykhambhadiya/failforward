// auth.js: handles login, logout, token
export function saveToken(token) {
  localStorage.setItem('token', token);
}
export function getToken() {
  return localStorage.getItem('token');
}
export function logout() {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
}
export function requireAuth() {
  if (!getToken()) {
    window.location.href = 'login.html';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
});
