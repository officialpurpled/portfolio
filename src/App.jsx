import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PublicPage from "./pages/PublicPage"
import ProtectedPage from './pages/ProtectedPage'
import LoginPage from './pages/LoginPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route Route path="/" element={<PublicPage />} />
        <Route Route path="/admin" element={<ProtectedPage />} />
        <Route Route path="/login" element={<LoginPage />} />
      </Routes>
    </Router>
  )
}

export default App
