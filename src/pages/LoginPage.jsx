import { Button } from "@chakra-ui/react"
import { useNavigate } from "react-router-dom"

function LoginPage() {
  const navigate = useNavigate()

  const handleLogin = () => {
    navigate('/admin')
  }

  return (
    <Button
      onClick={handleLogin}
    >Redirect</Button>
  )
}

export default LoginPage