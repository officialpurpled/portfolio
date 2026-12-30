import { Box, Heading, Image, SimpleGrid, Text } from '@chakra-ui/react'
import { Palette, Terminal } from 'lucide-react'
import canvaIcon from '../../assets/images/about/canva.svg'
import corelIcon from '../../assets/images/about/corel-draw.svg'
import jsIcon from '../../assets/images/about/js.svg'
import mongoIcon from '../../assets/images/about/mongodb.svg'
import photoshopIcon from '../../assets/images/about/photoshop.svg'
import reactIcon from '../../assets/images/about/reactjs.svg'
import nodeIcon from '../../assets/images/about/nodejs.svg'

const techStack = [
  ['Node.js + Express.js', nodeIcon, "Server-side architecture that's fast and reliable. Express handles the heavy lifting for backend logic that scales."],
  ['React JS', reactIcon, 'Component-based interfaces that feel smooth. React keeps my frontend responsive, reusable, and user-focused.'],
  ['JavaScript', jsIcon, 'The glue that holds it all together. From client-side interactions to server-side logic, JavaScript is everywhere in my projects.'],
  ['MongoDB', mongoIcon, 'Flexible data modeling for projects that evolve. NoSQL structure that keeps things moving without rigid constraints.'],
]

const designStack = [
  ['Photoshop', photoshopIcon, 'Where details matter. Photoshop for mockups, design assets, and anything that needs pixel-perfect precision.'],
  ['CorelDraw', corelIcon, 'Vector graphics that scale flawlessly. Clean, crisp illustrations and logos that work at any size.'],
  ['Canva', canvaIcon, 'Quick execution without sacrificing quality. Canva for rapid designs and social media content that still hits.'],
]

function ToolGrid({ tools, icon: Icon }) {
  return (
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={{ base: '20px', md: '24px' }} justifyContent="center" alignItems="stretch" position="relative" zIndex="100">
      {tools.map(([name, image, description]) => (
        <Box key={name} display="flex" flexDirection="row" alignItems="stretch" justifyContent="flex-start" w="full" minW="0" maxW="500px" mx="auto" borderRadius="4px" bg="#20204d" boxShadow="4px 4px #6366f1" transition="transform 200ms ease, background 200ms ease, box-shadow 200ms ease" _hover={{ transform: 'translateY(-5px)', bg: 'rgba(32,32,77,.957)', boxShadow: '0 20px 40px rgba(99,102,241,.15)' }}>
          <Box w="40%" p="7px 15px" display="flex" justifyContent="center" alignItems="center">
            <Image src={image} alt="" w="100%" m="5px" objectFit="contain" objectPosition="top" />
          </Box>
          <Box color="#ffffffae" style={{ position: 'relative' }} m="5px" fontSize="13px" borderLeft="2px solid" borderRadius="3px" textAlign="left" p="10px 10px 34px" w="60%" h="auto" lineHeight="19px">
            <Text mb="5px" color="#6366f1" fontSize="18px" fontWeight="600" lineHeight="19px">{name}</Text>
            {description}
            <Box as={Icon} position="absolute" right="5px" bottom="10px" size={24} strokeWidth={2} color="#ffffffae" animation="blink 3s ease-out infinite" />
          </Box>
        </Box>
      ))}
    </SimpleGrid>
  )
}

export function About() {
  return (
    <Box as="section" id="about" p="10px" pb='20px' bg="#dbedfd" color="#000" overflow="hidden">
      <Heading as="h3" display="block" textAlign="center" p="10px" mt="10px" textDecoration="underline #6366f1 2px" fontSize="x-large">
        My Tools
      </Heading>

      <Box display='flex' flexDirection='column' width='fit-content' margin='0 auto'>
        <Text display="flex" alignItems="center" gap="10px" ml="10px" mb='7px' fontSize="16px" fontWeight="600" fontFamily="Verdana, Geneva, Tahoma, sans-serif" _before={{ content: '""', display: 'inline-block', w: '5px', h: '25px', borderRadius: '20px', bg: 'linear-gradient(120deg, #20204d, #6366f1 80%)' }}>
          Tech Stack
        </Text>
        <ToolGrid tools={techStack} icon={Terminal} />
      </Box>

      <Box pt="20px" display='flex' flexDirection='column' width='fit-content' margin='0 auto'>
        <Text display="flex" alignItems="center" gap="10px" ml="10px" mb='7px' fontSize="16px" fontWeight="600" fontFamily="Verdana, Geneva, Tahoma, sans-serif" _before={{ content: '""', display: 'inline-block', w: '5px', h: '25px', borderRadius: '20px', bg: 'linear-gradient(120deg, #20204d, #6366f1 80%)' }}>
          Design Stack
        </Text>
        <ToolGrid tools={designStack} icon={Palette} />
      </Box>
    </Box>
  )
}
