import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PublicPage from "./pages/PublicPage"
import LoginPage from './pages/LoginPage'
import AdminPage from './pages/AdminPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route Route path="/" element={<PublicPage />} />
        <Route Route path="/admin" element={<AdminPage />} />
        <Route Route path="/login" element={<LoginPage />} />
      </Routes>
    </Router>
  )
}

export default App
