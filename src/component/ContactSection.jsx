import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Box, Button, Heading, Input, Textarea, Text } from '@chakra-ui/react'
import { Inbox, Mail, Phone, Send, User } from 'lucide-react'

function Field({ label, name, type = 'text', icon: Icon, textarea = false }) {
  const inputProps = {
    name,
    type,
    required: true,
    outline: 'none',
    color: 'white',
    height: '35px',
    mt: '10px',
    mb: '10px',
    fontWeight: '500',
    bg: 'transparent',
    borderRadius: '15px',
    border: 'none',
    borderBottom: '2px solid #6366f1',
    fontSize: '16px',
    px: '10px',
    py: '5px',
    transition: '1200ms',
    _focus: { borderRadius: '0', boxShadow: 'none' },
  }

  return (
    <Box as="label" display="flex" flexDirection="column" w="85%" color="#6366f1">
      <Box display="flex" alignItems="center" gap="8px" fontSize="16px" fontFamily="'Franklin Gothic Medium', 'Arial Black'">
        <Icon size={18} strokeWidth={2} aria-hidden="true" />
        {label}
      </Box>
      {textarea ? (
        <Textarea name={name} required rows={2} outline="none" mt="15px" color="white" bg="transparent" borderBottomLeftRadius="10px" borderBottomRightRadius="10px" border="2px solid #6366f1" borderTop="none" fontSize="16px" p="5px" transition="1.6s" _focus={{ borderRadius: '0', boxShadow: 'none' }} />
      ) : (
        <Input {...inputProps} />
      )}
    </Box>
  )
}

export function Contact() {
  const formRef = useRef(null)
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSending(true)
    setStatus('')

    try {
      await emailjs.sendForm(
        'portfolio_contact',
        'template_v2yg7la',
        formRef.current,
        { publicKey: 'q6hBcmLBa5OjorFCc' },
      )
      formRef.current?.reset()
      setStatus('Message sent successfully!')
    } catch (error) {
      console.error('EmailJS failed to send the message:', error)
      setStatus('Unable to send your message. Please try again.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <Box as="section" id="contact" top="80px" p="10px" bg="#dbedfd" color="#20204d" overflow="hidden">
      <Box position="absolute" inset="0" backgroundImage="linear-gradient(rgba(116,0,101,.064) .2px, transparent 5px), linear-gradient(90deg, rgba(56,0,116,.064) .2px, transparent 20px)" backgroundSize="10px 10px" pointerEvents="none" zIndex="1" />
      <Heading as="h3" position="relative" zIndex="2" display="block" textAlign="center" p="10px" mt="10px" textDecoration="underline #6366f1 2px" fontSize="x-large">
        Contact Me
      </Heading>
      <Box position="relative" zIndex="2" display="flex" flexDirection="column" justifyContent="center" alignItems="center" mb="50px">
        <Box ref={formRef} as="form" onSubmit={handleSubmit} display="flex" alignItems="center" rowGap="15px" flexDirection="column" mt="22px" pt="35px" pb="20px" flex="1" border="2px solid #20204d" borderTop="none" borderBottom="none" borderRadius="5px" h="fit-content" w={{ base: '95%', md: '85%', lg: '70%' }} bg="#20204d">
          <Input name="title" type="hidden" value="From My Portfolio" />
          <Field label="Name" name="name" icon={User} />
          <Field label="Email" name="email" type="email" icon={Mail} />
          <Field label="Phone" name="phone" type="tel" icon={Phone} />
          <Field label="Message" name="message" icon={Inbox} textarea />
          {status && (
            <Text role="status" aria-live="polite" color="#fff" fontSize="14px" textAlign="center" px="10px">
              {status}
            </Text>
          )}
          <Button type="submit" disabled={isSending} display="flex" alignItems="center" justifyContent="center" gap="7px" fontWeight="700" fontSize="16px" letterSpacing="2px" w="40%" h="auto" border="1.5px solid" mt="5px" py="7px" borderRadius="20px" color="#fff" bg="#6366f1" textTransform="uppercase" transition="all .7s" _hover={{ bg: 'transparent', color: '#6366f1' }} _disabled={{ opacity: .7, cursor: 'not-allowed' }}>
            {isSending ? 'Sending' : 'Send'}
            <Send size={20} strokeWidth={2} />
          </Button>

        </Box>
      </Box>
    </Box>
  )
}
