import {
  Box, Heading, Image, Link, SimpleGrid, Text,
  Listbox,
  Stack,
  createListCollection,
  useListbox,
} from '@chakra-ui/react'
import { ArrowUpRight, Check, ClockFading, ListFilterIcon, NotebookPenIcon } from 'lucide-react'
import authImage from '../../assets/images/gallery/auth-dash.jpg'
import bookingImage from '../../assets/images/gallery/cinemasaga.png'
// import clipboardImage from '../assets/images/gallery/goman.jpg'
import jarvisImage from '../../assets/images/gallery/jarvis.png'
import lostFoundImage from '../../assets/images/gallery/lostfound.jpg'
import adminImage from '../../assets/images/gallery/ovs-admin.jpg'
import userImage from '../../assets/images/gallery/ovs-user.jpg'
import portfolioImage from '../../assets/images/gallery/porto.jpg'
import weatherImage from '../../assets/images/gallery/weather.jpg'
import youtubeImage from '../../assets/images/gallery/youtube.jpg'
import { useState, useEffect } from 'react'
import { fetchProjects } from '../../services/api'


const localProjects = [
  {
    title: 'My Portfolio',
    image: portfolioImage,
    role: 'Fullstack',
    description: 'Personal portfolio showcasing all my work. Built with clean, modern design principles. Responsive layout with dark theme, featuring project showcases and tech stack visualization.',
    stacks: ['HTML', 'CSS', 'JS', 'EmailJS'],
  },
  {
    title: 'Voting System (User)',
    image: userImage,
    role: 'Fullstack',
    status: 'Ongoing',
    description: 'Secure campus election voting platform. User-facing interface with authentication, ballot selection, and real-time vote submission. Built with full-stack architecture for seamless voting experirnce.',
    stacks: ['HTML', 'CSS', 'JS', 'ExpressJS', 'Cloudinary', 'MongoDB'],
    href: 'https://online-voting-system-jet-three.vercel.app/',
  },
  {
    title: 'Voting System (Admin)',
    image: adminImage,
    role: 'Fullstack',
    status: 'Done',
    description: 'Administrative dashboard for election management. Create election monitor voting progress, manage candidates and view real-time analytics. Role-based access control for secure operations.',
    stacks: ['HTML', 'CSS', 'JS', 'ExpressJS', 'Cloudinary', 'MongoDB'],
    href: 'https://admin-online-voting-system.vercel.app/overview.html',
  },
  {
    title: 'Lost & Found Management System',
    image: lostFoundImage,
    role: 'Backend',
    status: 'Done',
    description: 'Backend infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.',
    stacks: ['ExpressJS', 'Cloudinary', 'MongoDB'],
    href: 'https://dammylarey26.github.io/dammylarey',
  },
  {
    title: 'Youtube Dashboard Replica',
    image: youtubeImage,
    role: 'Frontend',
    description: 'Frontend recreation of Youtube interface focusing on responsive design and UI accuracy.',
    stacks: ['HTML', 'CSS'],
    href: 'https://officialpurpled.github.io/youtube-v2',
  },
  {
    title: 'Weather System',
    image: weatherImage,
    role: 'Frontend',
    status: 'Done',
    description: 'Real-time weather application with live forecasts and news integrated. Clean, intuitive UI for quick weather checks and update.',
    stacks: ['HTML', 'CSS', 'JS', 'Open Weather API', 'GNews API'],
    href: 'https://officialpurpled.github.io/daily-weather',
  },
  {
    title: 'Booking Website',
    image: bookingImage,
    role: 'Frontend',
    status: 'Done',
    description: 'Cinema Saga is a movie ticket booking website for discovering films, selecting showtimes, and reserving seats through a clean, responsive interface.',
    stacks: ['HTML', 'CSS', 'JS'],
    href: 'https://officialpurpled.github.io/cinemawebsite/',
  },
  {
    title: 'Online Clipboard',
    image: portfolioImage,
    role: 'Fullstack',
    status: 'Pending',
    description: 'This is an online clipboard for storing and sharing text across devices. Create, retrieve, and copy snippets through a simple, accessible web interface.',
    stacks: ['ReactJS', 'CSS', 'NodeJS', 'ExpressJS', 'MongoDB'],
    href: 'https://clip-online.onrender.com',
  },
  {
    title: 'Jarvis AI',
    image: jarvisImage,
    role: 'Fullstack',
    status: 'Pending',
    description: 'Intelligent chatbot application with natural language capabilities. Real-time messaging, conversation history, and contextual responses.',
    stacks: ['HTML', 'CSS', 'JS', 'ExpressJS', 'MongoDB'],
    href: 'https://officialpurpled.github.io/hey_jarvis/v3',
  },
  {
    title: 'Authentication Dashboard',
    image: authImage,
    role: 'Frontend',
    status: 'Pending',
    description: 'Mordern authentication UI with login and signup flows. Clean design with form validation and user-friendly interface.',
    stacks: ['ReactJS', 'CSS'],
    href: 'https://officialpurpled.github.io/userauth',
  },
]

const galleryCategory = createListCollection({
  items: [
    { label: "All", value: "all" },
    { label: "Web", value: "dev" },
    { label: "Analysis", value: "analysis" },
    { label: "Graphics", value: "graphics" },
  ],
})

const List = ({ display, listbox }) => {
  return (
    <Stack display={display} position='absolute' left='0' right='0' maxWidth="300px" width="full" mx="auto" mb="20px">
      <Listbox.RootProvider value={listbox}>
        <Listbox.Content
          bg="#292960"
          border="1px solid #6366f1"
          borderRadius="12px"
          p="6px"
          boxShadow="0 12px 30px rgba(0,0,0,.35)"
        >
          {galleryCategory.items.map((category) => (
            <Listbox.Item
              item={category}
              key={category.value}
              display="flex"
              alignItems="center"
              gap="8px"
              px="12px"
              py="9px"
              borderRadius="8px"
              cursor="pointer"
              transition="background .2s ease, color .2s ease"
              _hover={{ bg: "#3b3b79" }}
              _selected={{ bg: "#6366f1", color: "#fff" }}
            >
              <Listbox.ItemText flex="1">{category.label}</Listbox.ItemText>
              <Listbox.ItemIndicator>
                <Check size={16} strokeWidth={2.5} aria-hidden="true" />
              </Listbox.ItemIndicator>
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox.RootProvider>
    </Stack>
  )
}

export function Gallery() {

  const [projects, setProjects] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch (error) {
        setProjects(localProjects.map((project) => ({ ...project, category: 'dev' })));
        console.error('Error fetching projects:', error);
      }
    };

    fetchData();
  }, []);

  const [isClicked, setIsClicked] = useState(false)
  const listbox = useListbox({
    collection: galleryCategory,
    defaultValue: ['all'],
    selectionMode: 'single',
    onValueChange: () => setIsClicked(false),
  })
  const selectedCategory = listbox.value[0] ?? 'all'
  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter((project) => project.category?.toLowerCase() === selectedCategory)

  return (
    <Box as="section" id="gallery" position="relative" zIndex={10} p="10px" bg="#20204d" color="#fff" overflow="hidden">
      <Heading
        as="h3"
        display="flex"
        alignItems="center"
        justifyContent="center"
        position='relative'
        w='fit-content'
        m='0 auto'
        gap="10px"
        p="10px"
        mt="10px"
        mb="10px"
        textDecoration="underline"
        textDecorationColor="#6366f1"
        textDecorationThickness="2px"
        fontSize="x-large"
      >
        My Gallery
        <Box
          as="button"
          type="button"
          position='absolute'
          right='-30px'
          display="inline-flex"
          alignItems="center"
          justifyContent="center"
          w="30px"
          h="30px"
          borderRadius="full"
          border={isClicked ? '1px solid #fff' : 'transparent'}
          color="#fff"
          cursor="pointer"
          transition="background .2s ease, transform .2s ease"
          _hover={{ transform: 'translateY(-1px)' }}
          _focusVisible={{ outline: '2px solid #fff', outlineOffset: '2px' }}
          onClick={() => setIsClicked((open) => !open)}
        >
          <ListFilterIcon size={18} strokeWidth={2} />
        </Box>
      </Heading>

      <List display={isClicked ? 'flex' : 'none'} listbox={listbox} />

      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} justifyContent="center" alignItems="center" pb="30px" columnGap="30px" rowGap="25px">
        {filteredProjects.length === 0
          ? <Box display="flex" w='100dvw' color='#9a9ac6' flexDir='column' margin='0 auto' alignItems="center" justifyContent='center' overflow="hidden" minHeight='150px'>
            <NotebookPenIcon width='70px' height='70px' />
            <Text mt='15px' > No project available </Text>
          </Box>
          : filteredProjects.map((project) => {
            const StatusIcon = project.status === 'Done' ? Check : ClockFading
            const statusColor = project.status === 'Done' ? 'green' : 'gold'
            return (
              <Box key={project.title} display="flex" flexDirection="column" alignItems="center" bg="white" border="1px solid #6366f1" borderRadius="1.5%" overflow="hidden" transition="all 300ms" _hover={{ transform: 'translateY(-3px)', boxShadow: '12px 2px 60px rgba(115,44,201,.484)' }}>
                <Box w="100%" bg="#20204d">
                  <Image src={project.image} alt="" w="100%" h="240px" objectFit="cover" objectPosition="center" />
                </Box>
                <Box w="100%" bg="#20204d" p="10px" pt="5px">
                  <Box display="flex" alignItems="center">
                    <Heading as="h2" flex="1" fontSize="16px" fontWeight="500" whiteSpace="nowrap" overflow="hidden" textOverflow="ellipsis">{project.title}</Heading>
                    {project.status && (
                      <Box
                        as="span"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        p="1px 5px"
                        h="30px"
                        minW="30px"
                        overflow="hidden"
                        border="1.2px solid"
                        borderColor={statusColor === 'green' ? 'rgb(0,128,0)' : 'rgb(193,140,6)'}
                        borderRadius="20px"
                        bg={statusColor === 'green' ? 'rgba(0,128,0,.233)' : 'rgba(173,126,8,.21)'}
                        cursor="pointer"
                        transition="all .7s ease-in-out"
                        _hover={{ '& i': { opacity: 1, maxWidth: '100px', ml: '3px', mr: '4px' } }}
                      >
                        <StatusIcon size={16} strokeWidth={2} />
                        <Box as="i" opacity="0" maxW="0" overflow="hidden" whiteSpace="nowrap" textOverflow="ellipsis" fontSize="13px" fontStyle="normal" transition="all .6s ease-in-out">{project.status}</Box>
                      </Box>
                    )}
                  </Box>
                  <Text fontSize="15px" color="#ffffffae" my="5px">{project.role}</Text>
                  <Text fontSize="13px" color="#ffffffae">{project.description}</Text>
                  <Box display="flex" flexWrap="wrap" gap="7px" mt="10px" mb="5px">
                    {project.stacks.map((stack) => (
                      <Text key={stack} px="4px" py="1px" fontSize="12px" border="1px purple solid" borderRadius="5px" bg="rgba(128,0,128,.233)" color="#fff">{stack}</Text>
                    ))}
                  </Box>
                  {project.href ? (
                    <Box as="button" p="3px 10px" bg="#6366f1" color="#20204d" mt="5px" fontWeight="500" border="2px solid" borderRadius="5px">
                      <Link href={project.href} target="_blank" rel="noreferrer" display="flex" alignItems="center" justifyContent="center" gap="6px" color="#20204d">
                        View Project
                        <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </Box>
                  ) : (
                    <Box as="button" p="3px 10px" bg="#6366f1" color="#20204d" mt="5px" fontWeight="500" border="2px solid" borderRadius="5px">
                      <Box display="flex" alignItems="center" justifyContent="center" gap="6px">
                        View Project
                        <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>
            )
          })
        }
      </SimpleGrid>
    </Box>
  )
}
