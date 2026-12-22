(async function () {
    const token = localStorage.getItem('token');
    const logoutBtn = document.getElementById('logout-btn');
    const nameEl = document.getElementById('username-display');
    if (!token || !logoutBtn) return;
  
    logoutBtn.style.display = 'inline-block';
  
    try {
        const res = await fetch('/api/users/profile', {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
            const result = await res.json();
            nameEl.textContent = result.data?.username || '';
        }
    } catch (_) {}
  
    logoutBtn.addEventListener('click', async () => {
        try {
            await fetch('/api/users/logout', {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` }
            });
        } finally {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
    });
})();