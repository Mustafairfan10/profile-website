import { CONTACT } from '../data/site'

export const waLink = (text = "Hi Profile, I'd like to discuss a project.") =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`

export const telLink = () => `tel:${CONTACT.phoneE164}`
export const mailLink = () => `mailto:${CONTACT.email}`
/** The office on Google Maps (the plus code pins the exact building). */
export const mapLink = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapQuery)}`

