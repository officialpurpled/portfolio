import SideBar from "@/component/admin/AdminSideBar"
import { AuthContext } from "@/context/AuthContext"
import { Button, Container, Text } from "@chakra-ui/react"
import { useContext } from "react"
import { Navigate, Outlet } from "react-router-dom"

function AdminPage() {
  const { user, setUser, loading } = useContext(AuthContext)

  if (loading) {
    return <Text> Loading the page </Text>
  }

  if (!user) {
    return <Navigate to='/login' replace />
  }

  return (
    <Container>
      <Text>Welcome {user.name}!</Text>
      <Text as='span'>Email {user.email}!</Text>

      <Button onClick={() => {
        localStorage.removeItem('authToken')
        setUser(null)
      }}>
        Log Out
      </Button>

      <SideBar />
      <Outlet />
    </Container>
  )
}

export default AdminPage