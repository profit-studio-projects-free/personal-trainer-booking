import { format, isValid, parse } from 'date-fns'

const TIME_FORMAT = 'HH:mm:ss'
const TIME_DISPLAY = 'h:mm a'
const DATE_FORMAT = 'yyyy-MM-dd'
const DATE_DISPLAY = 'EEEE, MMM d'

export function toDateString(date: Date) {
  return format(date, DATE_FORMAT)
}

export function toTimeString(date: Date) {
  return format(date, TIME_FORMAT)
}

export function fromDateAndTime(dateStr: string, timeStr: string): Date {
  const parsed = parse(`${dateStr} ${timeStr}`, `${DATE_FORMAT} ${TIME_FORMAT}`, new Date())
  return parsed
}

export function safeFormatTime(value: string | Date | null | undefined): string {
  if (!value) return ''
  if (value instanceof Date) {
    return isValid(value) ? format(value, TIME_DISPLAY) : ''
  }
  // Treat HH:mm:ss / HH:mm as wall time (avoid TZ shifts).
  if (typeof value === 'string') {
    const v = value.length === 5 ? `${value}:00` : value
    const parsed = parse(v, TIME_FORMAT, new Date())
    return isValid(parsed) ? format(parsed, TIME_DISPLAY) : ''
  }
  return ''
}

export function safeFormatDate(value: string | Date | null | undefined, dateFormat = DATE_DISPLAY): string {
  if (!value) return ''
  if (value instanceof Date) return isValid(value) ? format(value, dateFormat) : ''
  if (typeof value === 'string') {
    // YYYY-MM-DD treated as local date to avoid TZ shifts.
    const parsed = parse(value, DATE_FORMAT, new Date())
    return isValid(parsed) ? format(parsed, dateFormat) : ''
  }
  return ''
}

export function formatPrice(value: number) {
  if (Number.isNaN(value)) return '$0'
  if (value % 1 === 0) return `$${value}`
  return `$${value.toFixed(2)}`
}

export function formatDuration(minutes: number) {
  if (!minutes || minutes <= 0) return '—'
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rem = minutes % 60
  if (rem === 0) return `${hours}h`
  return `${hours}h ${rem}m`
}

export function initialsFrom(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join('')
}
