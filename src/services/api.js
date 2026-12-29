// const API_ORIGIN = 'https://portfolio-backend-k6ex.onrender.com'
export const API_ORIGIN = 'http://localhost:5000'
const PROJECTS_URL = `${API_ORIGIN}/api/projects`
const projectImages = import.meta.glob('../assets/images/gallery/*', {
  query: '?url',
  import: 'default',
})

async function getImageUrl(path) {
  if (!path) return ''

  const fileName = path.split('/').pop()
  const localImage = projectImages[`../assets/images/gallery/${fileName}`]

  if (localImage) return localImage()

  return new URL(path, `${API_ORIGIN}/`).href
}

async function fetchProjects() {
  const response = await fetch(PROJECTS_URL)

  if (!response.ok) {
    throw new Error(`Projects request failed with status ${response.status}`)
  }

  const payload = await response.json()

  if (!payload.success || !Array.isArray(payload.data)) {
    throw new Error('Projects response did not contain a valid project list')
  }

  return Promise.all(
    payload.data
      .filter((project) => project.isVisible)
      .map(async (project) => ({
        title: project.title,
        image: await getImageUrl(project.poster?.url),
        role: project.type,
        category: project.category,
        description: project.description,
        stacks: project.stacks ?? [],
        status: project.status === 'completed' ? 'Done' : 'Ongoing',
        href: project.link?.live || project.link?.preview || project.link?.github || '',
      })),
  )
}

async function fetchProfile() {
  const token = localStorage.getItem('authToken')
  console.log(token)

  const response = await fetch(`${API_ORIGIN}/api/admin/profile`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  })
  if (!response.ok) {
    throw new Error(`Profile request failed with status ${response.status}`)
  }
  const payload = await response.json()
  if (!payload.success) {
    throw new Error(payload.message || 'Profile unavailable')
  }

  return {
    name: payload.data.username,
    email: payload.data.email,
  }
}

export { fetchProjects, fetchProfile }