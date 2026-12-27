import { useEffect, useState } from 'react'
import { Box } from '@chakra-ui/react'
import { ArrowUp } from 'lucide-react'

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 300)

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 5, behavior: 'smooth' })
  }

  if (!isVisible) return null

  return (
    <Box
      as="button"
      type="button"
      position="fixed"
      right={{ base: '16px', md: '24px' }}
      bottom={{ base: '16px', md: '24px' }}
      zIndex="1000"
      display="flex"
      alignItems="center"
      justifyContent="center"
      w="48px"
      h="48px"
      border="1px solid"
      borderColor="whiteAlpha.400"
      borderRadius="full"
      bg="#6366f1"
      color="white"
      boxShadow="0 8px 24px rgba(0,0,0,.35)"
      cursor="pointer"
      transition="transform .2s ease, background .2s ease"
      _hover={{ bg: '#4f46e5', transform: 'translateY(-2px)' }}
      _focusVisible={{ outline: '2px solid white', outlineOffset: '3px' }}
      aria-label="Scroll to top"
      title="Scroll to top"
      onClick={scrollToTop}
    >
      <ArrowUp size={22} strokeWidth={2.5} aria-hidden="true" />
    </Box>
  )
}
