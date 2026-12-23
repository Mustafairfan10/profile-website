import { CONTACT } from '../data/site'

export const waLink = (text = "Hi Profile, I'd like to discuss a project.") =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`

export const telLink = () => `tel:${CONTACT.phoneE164}`
export const mailLink = () => `mailto:${CONTACT.email}`

