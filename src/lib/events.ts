/**
 * Event module utilities — date formatting, sorting, calendar links, validation.
 */

export type EventStatus = 'upcoming' | 'past' | 'cancelled';

export interface EventData {
  id: string;
  title: string;
  date: Date;
  time: string;
  location: string;
  description: string;
  status: EventStatus;
  registrationUrl?: string;
  coverColor: 'blue' | 'red' | 'navy';
  order: number;
}

export interface RegistrationInput {
  name: string;
  phone: string;
  email: string;
  eventSlug: string;
  notes?: string;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function formatEventDate(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

export function formatEventDateShort(date: Date): string {
  const d = date.getUTCDate();
  const m = MONTHS[date.getUTCMonth()].slice(0, 3);
  return `${m} ${d}`;
}

export function sortEvents<T extends { data: { order: number; date: Date; status: EventStatus } }>(
  items: T[]
): T[] {
  return [...items].sort((a, b) => {
    const statusOrder = (s: EventStatus) => (s === 'upcoming' ? 0 : s === 'past' ? 1 : 2);
    const sd = statusOrder(a.data.status) - statusOrder(b.data.status);
    if (sd !== 0) return sd;
    if (a.data.status === 'upcoming') {
      return a.data.date.getTime() - b.data.date.getTime();
    }
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export function registrationHref(slug: string): string {
  return `/events/register?event=${encodeURIComponent(slug)}`;
}

export function parseEventTime(time: string): { hours: number; minutes: number } {
  const match = time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!match) return { hours: 19, minutes: 0 };
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const meridiem = match[3]?.toUpperCase();
  if (meridiem === 'PM' && hours < 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return { hours, minutes };
}

/** Google Calendar “template” URL (placeholder integration). */
export function buildGoogleCalendarUrl(event: EventData, siteOrigin: string): string {
  const { hours, minutes } = parseEventTime(event.time);
  const start = new Date(event.date);
  start.setUTCHours(hours - 5, minutes, 0, 0); // rough IST → UTC offset for stub
  const end = new Date(start.getTime() + 90 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: `${event.description}\n\nMore: ${siteOrigin}/events/${event.id}/`,
    location: event.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(event: EventData, siteOrigin: string): string {
  const { hours, minutes } = parseEventTime(event.time);
  const start = new Date(event.date);
  start.setUTCHours(hours - 5, minutes, 0, 0);
  const end = new Date(start.getTime() + 90 * 60 * 1000);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z/, 'Z');
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z/, 'Z');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WiseAitechs//Events//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@wiseaitechs.online`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${event.title.replace(/,/g, '\\,')}`,
    `DESCRIPTION:${event.description.replace(/\n/g, '\\n').replace(/,/g, '\\,')}`,
    `LOCATION:${event.location.replace(/,/g, '\\,')}`,
    `URL:${siteOrigin}/events/${event.id}/`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function validateRegistration(input: RegistrationInput): string | null {
  if (!input.name.trim()) return 'Please enter your name.';
  if (!input.phone.trim()) return 'Please enter your phone or WhatsApp number.';
  if (!input.eventSlug.trim()) return 'Please select an event.';
  if (input.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    return 'Please enter a valid email address.';
  }
  return null;
}

export function sanitizeField(value: string, maxLen = 500): string {
  return value.trim().slice(0, maxLen);
}
