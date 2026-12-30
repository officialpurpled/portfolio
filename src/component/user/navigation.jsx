import { Box, Flex, Image, Link } from '@chakra-ui/react'
// import { Camera, GitFork, MessageCircle, Music2, X } from 'lucide-react'
import portfolioLogo from '../../assets/images/logo/portfolio.png'
import whatsapp from '../../assets/images/logo/whatsapp.svg'
import x from '../../assets/images/logo/x.svg'
import github from '../../assets/images/logo/git.svg'
import instagram from '../../assets/images/logo/instagram.svg'
import tiktok from '../../assets/images/logo/tiktok.svg'

export function Navigation() {
  const socials = [
    { name: 'WhatsApp', href: 'https://wa.me/2349019721058/', icon: whatsapp },
    { name: 'X', href: 'https://x.com/purpledragon_00/', icon: x },
    { name: 'GitHub', href: 'https://github.com/officialpurpled/', icon: github },
    { name: 'Instagram', href: 'https://instagram.com/official_purple_dragon/', icon: instagram },
    { name: 'TikTok', href: 'https://tiktok.com/official.purple.dragon/', icon: tiktok },
  ]

  return (
    <Flex as="nav" h="70px" px="4px" align="center" justify="space-between" bg="#dbedfd">
      <Link href="#home" aria-label="Back to top">
        <Image src={portfolioLogo} alt="Portfolio" w="170px" h="40px" objectFit="contain" />
      </Link>
      <Flex align="center" justify="space-between" gap="10px" minW="100px" maxW="250px" flex="1" ml="15px" mr="7px">
        {socials.map((social) => (
          <Link
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.name}
            title={social.name}
            position="relative"
            display="flex"
            flexDirection="column"
            alignItems="center"
            color="#20204d"
            _hover={{ '& span': { opacity: 1 } }}
          >
            <Image src={social.icon} alt={social.name} w="20px" h="20px" />
            <Box
              as="span"
              position="absolute"
              bottom="-25px"
              opacity="0"
              fontSize="12px"
              color="aliceblue"
              bg="#20204dac"
              px="4px"
              py="1px"
              borderRadius="2px"
              pointerEvents="none"
              transition="700ms"
            >
              {social.name.toLowerCase()}
            </Box>
          </Link>
        ))}
      </Flex>
    </Flex>
  )
}