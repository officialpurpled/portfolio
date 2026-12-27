import { AuthContext } from "@/context/AuthContext"
import { Button, Container, Text } from "@chakra-ui/react"
import { useContext, useEffect } from "react"
import { Navigate } from "react-router-dom"

function ProtectedPage() {
  const { user, setUser, loading } = useContext(AuthContext)

  if (loading) {
    return <Text> Loading the page </Text>
  }

  if (!user) {
    return <Navigate to='/login' replace />
  }

  return (
    <Container>
      <Text>Welcome {user?.name}!</Text>
      <Button onClick={() => {
        setUser({
          name: 'Olamilekan',
          email: 'admin@portfolio.com'
        })
      }}>
        Change User
      </Button>
      <Button onClick={() => {
        setUser(null)
      }}>
        Log Out User
      </Button>
    </Container>
  )
}

export default ProtectedPage