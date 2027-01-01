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
  /** Length of the session. Defaults to 90 minutes. */
  durationMinutes?: number;
  /** Repeats on the weekday of `date`. */
  recurring?: 'weekly';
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

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** "Every Thursday" for weekly events, otherwise the calendar date. */
export function eventDateLabel(event: { date: Date; recurring?: 'weekly' }, short = false): string {
  if (event.recurring === 'weekly') return `Every ${WEEKDAYS[event.date.getUTCDay()]}`;
  return short ? formatEventDateShort(event.date) : formatEventDate(event.date);
}

/**
 * Brings events up to date at build time, so old sessions never show as upcoming:
 * weekly events move to their next occurrence, and finished one-off events become past.
 */
export function resolveEvents<
  T extends { data: Pick<EventData, 'date' | 'time' | 'status' | 'durationMinutes' | 'recurring'> }
>(items: T[], now = new Date()): T[] {
  return items.map((item) => {
    if (item.data.status !== 'upcoming') return item;
    let { date } = item.data;
    const hasEnded = () => getEventWindow({ ...item.data, date }).endUtc <= now;
    if (!hasEnded()) return item;
    if (item.data.recurring !== 'weekly') return { ...item, data: { ...item.data, status: 'past' } };
    while (hasEnded()) date = new Date(date.getTime() + 7 * 24 * 60 * 60 * 1000);
    return { ...item, data: { ...item.data, date } };
  });
}

function utcDay(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

export function sortEvents<T extends { data: { order: number; date: Date; status: EventStatus } }>(
  items: T[]
): T[] {
  const today = utcDay(new Date());
  const rank = (item: T) => {
    if (item.data.status === 'cancelled') return 3;
    if (item.data.status === 'past') return 2;
    return utcDay(item.data.date) >= today ? 0 : 1;
  };
  return [...items].sort((a, b) => {
    const rd = rank(a) - rank(b);
    if (rd !== 0) return rd;
    // Current and future sessions: soonest first. Stale upcoming and past: newest first.
    if (rank(a) === 0) return a.data.date.getTime() - b.data.date.getTime();
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export function registrationHref(slug: string): string {
  return `/events/register/?event=${encodeURIComponent(slug)}`;
}

export function parseEventTime(time: string): { hours: number; minutes: number } {
  const tokens = [...time.matchAll(/(\d{1,2}):(\d{2})\s*(AM|PM)?/gi)];
  const match = tokens[0];
  if (!match) return { hours: 19, minutes: 0 };
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  // "2:00–3:00 PM" only puts the meridiem on the end time.
  const meridiem = (match[3] ?? tokens.find((token) => token[3])?.[3])?.toUpperCase();
  if (meridiem === 'PM' && hours < 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return { hours, minutes };
}

const EVENT_TIMEZONE = 'Asia/Kolkata';
const IST_OFFSET_MINUTES = 5 * 60 + 30;
const DEFAULT_DURATION_MS = 90 * 60 * 1000;

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** IST wall-clock start/end for an event (date from content + time string). */
export function getEventWindow(event: Pick<EventData, 'date' | 'time' | 'durationMinutes'>): { startUtc: Date; endUtc: Date; istLocal: string } {
  const { hours, minutes } = parseEventTime(event.time);
  const y = event.date.getUTCFullYear();
  const mo = event.date.getUTCMonth();
  const day = event.date.getUTCDate();
  const startUtc = new Date(
    Date.UTC(y, mo, day, hours, minutes - IST_OFFSET_MINUTES, 0, 0)
  );
  const durationMs = (event.durationMinutes ?? DEFAULT_DURATION_MS / 60000) * 60 * 1000;
  const endUtc = new Date(startUtc.getTime() + durationMs);
  const istLocal = `${y}${pad2(mo + 1)}${pad2(day)}T${pad2(hours)}${pad2(minutes)}00`;
  return { startUtc, endUtc, istLocal };
}

function formatUtcForCalendar(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z/, 'Z');
}

function utcToIstLocal(d: Date): string {
  const ist = new Date(d.getTime() + IST_OFFSET_MINUTES * 60 * 1000);
  return `${ist.getUTCFullYear()}${pad2(ist.getUTCMonth() + 1)}${pad2(ist.getUTCDate())}T${pad2(ist.getUTCHours())}${pad2(ist.getUTCMinutes())}00`;
}

function escapeIcsText(value: string): string {
  return value.replace(/\n/g, '\\n').replace(/,/g, '\\,');
}

const ICS_TIMEZONE_BLOCK = [
  'BEGIN:VTIMEZONE',
  `TZID:${EVENT_TIMEZONE}`,
  'BEGIN:STANDARD',
  'TZOFFSETFROM:+0530',
  'TZOFFSETTO:+0530',
  'TZNAME:IST',
  'DTSTART:19700101T000000',
  'END:STANDARD',
  'END:VTIMEZONE',
].join('\r\n');

/** Google Calendar template URL (UTC timestamps derived from Asia/Kolkata). */
export function buildGoogleCalendarUrl(event: EventData, siteOrigin: string): string {
  const { startUtc, endUtc } = getEventWindow(event);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${formatUtcForCalendar(startUtc)}/${formatUtcForCalendar(endUtc)}`,
    details: `${event.description}\n\nMore: ${siteOrigin}/events/${event.id}/`,
    location: event.location,
    ctz: EVENT_TIMEZONE,
  });
  if (event.recurring === 'weekly') params.set('recur', 'RRULE:FREQ=WEEKLY');
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(event: EventData, siteOrigin: string): string {
  const { endUtc, istLocal } = getEventWindow(event);
  const istEnd = utcToIstLocal(endUtc);
  const stamp = formatUtcForCalendar(new Date());

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WiseAitechs//Events//EN',
    'CALSCALE:GREGORIAN',
    ICS_TIMEZONE_BLOCK,
    'BEGIN:VEVENT',
    `UID:${event.id}@wiseaitechs.online`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=${EVENT_TIMEZONE}:${istLocal}`,
    `DTEND;TZID=${EVENT_TIMEZONE}:${istEnd}`,
    ...(event.recurring === 'weekly' ? ['RRULE:FREQ=WEEKLY'] : []),
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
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
