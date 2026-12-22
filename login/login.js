lucide.createIcons();

function handleAuthCallback() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const status = params.get('status');
  const googleToken = params.get('tid')

  const isError = status.includes('unable') ? 'error' : 'info'
  if (status) {
    showMsg(status, isError)
  }

  if (googleToken) {
    localStorage.setItem('token', googleToken);
    window.history.replaceState({}, '', '/login');

    setTimeout(() => {
      window.location.href = '../admin';
    }, 1500)
  }
}

document.getElementById('googleBtn').addEventListener('click', () => {
  window.location.href = 'http://localhost:5000/auth/google/';
});

const formElem = document.querySelector('form')
const submitBtn = document.querySelector('.primary-button')
const statusBox = document.querySelector('.status-box')
const passwordEye = document.querySelector('.password-toggle')


function showMsg(msg, type = 'info') {
  statusBox.hidden = false
  statusBox.className = 'status-box'
  statusBox.classList.add(type === 'error' ? 'is-error' : 'is-success')
  statusBox.textContent = msg
}

function togglePassword() {
  let isVisible = false
  passwordEye.addEventListener('click', () => {
    isVisible = !isVisible
    const typeVal = isVisible ? 'text' : 'password'
    passwordEye.innerHTML = isVisible ? '<i data-lucide="eye-off"></i>' : '<i data-lucide="eye"></i>'
    document.getElementById('password').setAttribute('type', typeVal)
    lucide.createIcons()
  })
}

formElem.addEventListener('submit', async (e) => {
  e.preventDefault()

  statusBox.hidden = true
  statusBox.className = 'status-box'
  statusBox.textContent = ''

  const form = new FormData(formElem)

  if (!form) return
  const formData = {
    email: form.get('email'),
    password: form.get('password'),
    accessId: form.get('securityKey')
  }

  try {
    submitBtn.disabled = true
    submitBtn.textContent = 'Signing in...'

    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        "Content-Type": 'application/json'
      },
      body: JSON.stringify(formData)
    })

    const data = await res.json()

    if (!res.ok || data.success === false || data.sucess === false) {
      showMsg(data.message || 'Unable to sign in. Please check your details.', 'error')
      return
    }

    if (!data.data) {
      throw new Error('Login response did not include an access token')
    }

    localStorage.setItem('token', data.data)
    showMsg(data.message || 'Signed in successfully.', 'success')
    window.location.href = '../admin'
  } catch (error) {
    console.error('Login failed:', error)
    showMsg('Unable to sign in right now. Please try again.', 'error')
  } finally {
    submitBtn.disabled = false
    submitBtn.removeAttribute('aria-busy')
    submitBtn.textContent = 'Sign in'
  }
})

document.addEventListener('DOMContentLoaded', () => {
  handleAuthCallback()
  togglePassword()
})