import { AuthContext } from "@/context/AuthContext"
import { API_ORIGIN, fetchProfile } from "@/services/api"
import login from "@/services/auth"
import { Button, Text } from "@chakra-ui/react"
import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [access, setAccess] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { setUser } = useContext(AuthContext)

  useEffect(() => {
    const handleCallback = async () => {
      const params = new URLSearchParams(
        window.location.hash.slice(1)
      );

      const status = params.get("status");
      const googleToken = params.get("tid");

      if (!status) return;

      window.history.replaceState(
        null,
        "",
        window.location.pathname
      );

      if (!googleToken) {
        setError(status);
        return;
      }

      localStorage.setItem("authToken", googleToken);
      setLoading(true);

      try {
        const profile = await fetchProfile();

        setUser(profile);

        navigate("/admin", { replace: true });
      } catch (error) {
        localStorage.removeItem("authToken");
        setUser(null);
        setError(error.message || "Google authentication failed.");
      } finally {
        setLoading(false);
      }
    };

    handleCallback();
  }, [navigate, setUser]);

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const token = await login({
        email,
        password,
        accessId: access
      })

      localStorage.setItem('authToken', token)

      const profile = await fetchProfile()
      setUser(profile)
      navigate('/admin')
    } catch (error) {
      setError(error.message)
      setUser(null)
      localStorage.removeItem('authToken')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          placeholder="Enter Email"
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          value={password}
          placeholder="Enter Password"
          onChange={e => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          value={access}
          placeholder="Enter Access Code"
          onChange={e => setAccess(e.target.value)}
          required
        />

        <Button
          type="submit"
          loading={loading}
          disabled={loading}
        >{loading ? 'Logging In' : 'Log In'}</Button>
        <Text>OR</Text>
        <Button
          disabled={loading}
          onClick={() => {
            window.location.href = `${API_ORIGIN}/auth/google`
          }}
        >Continue with Google</Button>
      </form>
      {error && <Text color='white'>{error}</Text>}
      <Button
      >Redirect</Button>
    </>
  )
}

export default LoginPage