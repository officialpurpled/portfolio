import { Box } from '@chakra-ui/react'
import { About } from '../component/user/AboutSection'
import { Contact } from '../component/user/ContactSection'
import { Gallery } from '../component/user/GallerySection'
import { Home } from '../component/user/HeroSection'
import { Navigation } from '../component/user/navigation'
import { Footer } from '../component/user/FooterSection'
import { ScrollToTop } from '../component/user/ScrollToTop'

function PublicPage() {
  return (
    <Box minH="100vh" bg="#20204d" color="#fff">
      <Box as="header" position="fixed" top="0" left="0" right="0" zIndex="999" bg="#dbedfd" borderBottom="1.2px solid #20204d">
        <Navigation />
      </Box>

      <Box as="main">
        <Home />
        <About />
        <Gallery />
        <Contact />
      </Box>

      <Footer />
      <ScrollToTop />
    </Box>
  )
}

export default PublicPage