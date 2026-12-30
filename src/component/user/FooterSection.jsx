import { useEffect, useRef } from 'react'
import { Box, Container, Flex, Heading, Image, Link, Text } from '@chakra-ui/react'
import { LucideGlobeCode } from 'lucide-react'
import whatsapp from '../../assets/images/logo/whatsapp.svg'

export function Footer() {
  const sectionRef = useRef(null)
  const today = new Date()

  useEffect(() => {
    let frame
    const updateParallax = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const section = sectionRef.current
        if (!section || window.innerWidth < 768) return
        const rect = section.getBoundingClientRect()
        const offset = Math.max(-35, Math.min(35, (window.innerHeight - rect.top) * 0.035))
        section.style.backgroundPositionY = `${offset}px`
      })
    }

    updateParallax()
    window.addEventListener('scroll', updateParallax, { passive: true })
    window.addEventListener('resize', updateParallax)
    return () => {
      window.removeEventListener('scroll', updateParallax)
      window.removeEventListener('resize', updateParallax)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <Box as="footer" position="relative" zIndex={10}>
      <Box
        ref={sectionRef}
        position="relative"
        minH={{ base: '560px', md: '620px' }}
        display="grid"
        placeItems="center"
        backgroundImage="linear-gradient(rgba(8,8,18,.82), rgba(8,8,18,.88)), url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=85')"
        backgroundSize="cover"
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        overflow="hidden"
      >
        <Box position="absolute" inset="0" bg="linear-gradient(90deg, rgba(124,58,237,.12), transparent 50%, rgba(124,58,237,.08))" />
        <Container maxW="1000px" px={{ base: 5, md: 8 }} position="relative" textAlign="center" py="16">
          {/* <Text color="purple.300" fontWeight="700" letterSpacing="widest" fontSize="s" mb="5">Available for work</Text> */}
          <Heading as="h2" fontSize={{ base: '4xl', md: '6xl' }} lineHeight="1.05" maxW="780px" mx="auto" mb="6">
            Let&apos;s build something memorable.
          </Heading>
          <Text color="gray.300" maxW="680px" mx="auto" lineHeight="tall" mb="8">
            I design and build clean, responsive digital experiences that feel modern, polished, and user-friendly across every device.
          </Text>
          <Flex gap="4" justify="center" wrap="wrap" mb="12">
            <Link href="#contact" textDecoration="none" px="6" py="3" borderRadius="full" bg="purple.600" color="white" fontWeight="700" _hover={{ bg: 'purple.500', transform: 'translateY(-1px)' }}>
              <LucideGlobeCode />
              Hire Me
            </Link>
            <Link href="https://wa.me/2349019721058" target="_blank" rel="noreferrer" display="flex" alignItems="center" gap="2" textDecoration="none" px="6" py="3" borderRadius="full" border="1px solid" bg="green.500" borderColor="whiteAlpha.300" color="white" fontWeight="700" _hover={{ bg: 'green.550', transform: 'translateY(-1px)' }}>
              <Image src={whatsapp} alt="" w="20px" h="20px" />
              Chat on whatsapp
            </Link>
          </Flex>
        </Container>
      </Box>
      <Box py="6" textAlign="center" bg="#09090b" borderTop="1px solid" borderColor="whiteAlpha.100">
        <Text color="gray.500" fontSize="sm">&copy; Copyright {today.getFullYear()} Akindeyinde Olalekan | Portfolio</Text>
      </Box>
    </Box>
  )
}
