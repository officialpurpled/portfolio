import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PublicPage from "./pages/PublicPage"
import LoginPage from './pages/LoginPage'
import AdminPage from './pages/AdminPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route Route path="/" element={<PublicPage />} />
        <Route Route path="/login" element={<LoginPage />} />
        <Route Route path="/admin" element={<AdminPage />} >
          <Route index element={<h2>Dashboard</h2>} />
          <Route path='projects' element={<h2>Projects</h2>} />
          <Route path='profile' element={<h2>Profile</h2>} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
