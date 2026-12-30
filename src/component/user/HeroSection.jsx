import { Box, Container, Flex, Grid, Heading, Image, Link, Text } from '@chakra-ui/react'
import { BadgeCheck, Download, Phone } from 'lucide-react'
import profileImage from '../../assets/images/img1.jpg'
import resumeFile from '../../assets/files/resume.docx?url'

export function Home() {
  return (
    <Box id="home" position="relative" zIndex={10} overflow="hidden" bg="#20204d">
      <Container maxW="none" px="10px">
        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} alignItems="center" py="3px">
          <Flex justify="center" align="center" w="95%" my="40px" position="relative">
            <Box position="relative" w={{ base: '250px', md: '381px' }} p="3px" borderRadius={{ base: '20px', md: 'full' }} bg="linear-gradient(135deg, #6366F1, #818CF8, #374358 90%)" _hover={{ bg: 'linear-gradient(35deg, #6366F1, #818CF8, #7687a9 70%)' }}>
              <Image src={profileImage} alt="My Big Picture" w="100%" aspectRatio="1" objectFit="cover" borderRadius={{ base: '20px', md: 'full' }} filter="grayscale(90%)" transition="filter 1s" _hover={{ filter: 'grayscale(0%)' }} />
              <Flex position="absolute" bottom="5%" right="15%" whiteSpace="nowrap" align="center" gap="5px" px="10px" py="5px" borderRadius="30px" bg="#dbedfd" color="#20204d" fontSize="14px" fontWeight="500" transform="rotate(5deg)" animation="ring 3s ease-in-out infinite">
                <BadgeCheck size={20} strokeWidth={2} />
                Available for work
              </Flex>
            </Box>
          </Flex>

          <Box display="flex" justifyContent="center" alignItems={{ base: 'center', lg: 'flex-start' }} flexDirection="column">
            <Text color="#6366f1" fontFamily="Arial" fontWeight="600" letterSpacing="3px" textTransform="uppercase" fontSize="13px" mb="12px" display="flex" alignItems="center" gap="10px" _before={{ content: '""', display: 'inline-block', w: { base: '0', lg: '28px' }, h: '1.5px', bg: '#6366f1' }}>
              Hi, I am
            </Text>
            <Heading as="h1" display="flex" flexDirection="column" alignItems={{ base: 'center', md: 'flex-start' }} columnGap="10px" mt="5px" mb="10px" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" letterSpacing="5px" textTransform="uppercase" fontSize="clamp(28px, 4vw, 60px)" lineHeight="normal" color="white">
              <Text as="span">Olalekan</Text>
              <Text as="span">Akindeyinde</Text>
            </Heading>
            <Flex wrap="wrap" gap="5px" mt="20px" mb="30px" fontFamily="Calibri" fontSize="14px">
              {['Web Developer', 'Graphic Design', 'Tech Enthusiast'].map((role) => (
                <Text key={role} px="15px" py="5px" borderRadius="30px" bg="rgba(182,212,237,.15)" border="1px solid" borderColor={role === 'Graphic Design' ? '#ffffffae' : '#6366f1'} color={role === 'Graphic Design' ? '#ffffffae' : '#6366f1'} textWrap="nowrap">
                  {role}
                </Text>
              ))}
            </Flex>
            <Flex gap="12px" align="center" wrap="wrap">
              <Link href="#contact" display="flex" alignItems="center" gap="8px" px="28px" py="12px" borderRadius="6px" bg="#6366f1" color="#fff" fontFamily="'DM Sans', sans-serif" fontSize="14px" fontWeight="500" letterSpacing=".3px" textDecoration='none' transition="all .2s" _hover={{ bg: '#5558e0', transform: 'translateY(-1px)' }}>
                <Phone size={18} strokeWidth={2} />
                Contact Me
              </Link>
              <Link href={resumeFile} download="olalekan-curriculum-vitae.docx" display="flex" alignItems="center" gap="8px" px="28px" py="12px" borderRadius="6px" border=".5px solid rgba(255,255,255,.2)" color="rgba(255,255,255,.7)" fontFamily="'DM Sans', sans-serif" fontSize="14px" fontWeight="500" letterSpacing=".3px" textDecoration='none' transition="all .2s" _hover={{ borderColor: 'rgba(255,255,255,.4)', color: '#fff', transform: 'translateY(-1px)' }}>
                <Download size={18} strokeWidth={2} aria-hidden="true" />
                Download CV
              </Link>
            </Flex>
          </Box>
        </Grid>

        <Flex borderTop="1.5px solid rgba(255,255,255,.06)" mt={{ base: '35px', lg: 0 }}>
          {[
            ['3+', 'Years Experience'],
            ['8+', 'Projects Built'],
            ['B.Sc', 'Computer Science, OOU'],
          ].map(([number, label]) => (
            <Box key={label} flex="1" py="16px" pl={{ base: '20px', md: '40px' }} borderRight="0.5px solid rgba(255,255,255,.06)" _last={{ borderRight: 'none' }}>
              <Heading fontFamily="'Bebas Neue', sans-serif" fontSize="28px" fontWeight="400" letterSpacing="1px" color="white">{number}</Heading>
              <Text mt="2px" color="rgba(255,255,255,.35)" fontSize="11px" letterSpacing="1.5px" textTransform="uppercase">{label}</Text>
            </Box>
          ))}
        </Flex>
      </Container>
    </Box>
  )
}
