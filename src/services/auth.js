import { API_ORIGIN } from "./api";
// import axios from 'axios'


const login = async (formdata) => {

  const response = await fetch(`${API_ORIGIN}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'Application/json'
    },
    body: JSON.stringify(formdata)
  })

  const payload = await response.json()

  if (!payload.success) {
    console.log(payload.message)
    throw new Error(payload.message)
  }

  // localStorage.setItem('authToken', payload.data)
  return payload.data
}

export default login