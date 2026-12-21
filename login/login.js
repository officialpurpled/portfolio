lucide.createIcons();

function handleAuthCallback() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const status = params.get('status');
  const googleToken = params.get('tid')

  if (status) {
    console.log(status)
  }

  if (googleToken) {
    localStorage.setItem('token', googleToken);
    window.history.replaceState({}, '', '/login');

    window.location.href = '../admin';
  }
}

handleAuthCallback()

document.getElementById('googleBtn').addEventListener('click', () => {
  window.location.href = 'http://localhost:5000/auth/google/';
});