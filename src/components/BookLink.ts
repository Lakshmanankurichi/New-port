import { site } from '../data/site'

/** "Book a call" goes to the calendar link, else email, else the contact section. */
export function bookHref() {
  if (site.contact.calendar) return site.contact.calendar
  if (site.contact.email) return `mailto:${site.contact.email}?subject=Let's%20talk`
  return ''
}
