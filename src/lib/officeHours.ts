export interface OfficeHoursStatus {
  isOpenNow: boolean
  currentCtLabel: string
  nextOpenWindow: string
}

const CT_TIMEZONE = 'America/Chicago'

export function getWillowbrookHoursStatus(date: Date = new Date()): OfficeHoursStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: CT_TIMEZONE,
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon'
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '10')
  const hour = hourRaw === 24 ? 0 : hourRaw
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0')
  const mins = hour * 60 + minute

  let isOpenNow = false
  if (weekday === 'Fri') {
    isOpenNow = mins >= 8 * 60 && mins < 14 * 60
  } else if (weekday !== 'Sat' && weekday !== 'Sun') {
    isOpenNow = mins >= 8 * 60 && mins < 17 * 60
  }

  let nextOpenWindow = 'Monday at 8:00 AM America/Chicago'
  if (isOpenNow) {
    nextOpenWindow = weekday === 'Fri' ? 'Open now until 2:00 PM CT' : 'Open now until 5:00 PM CT'
  } else if (weekday === 'Sat' || weekday === 'Sun') {
    nextOpenWindow = 'Monday at 8:00 AM America/Chicago'
  } else if (mins < 8 * 60) {
    nextOpenWindow = 'Today at 8:00 AM America/Chicago'
  } else if (weekday === 'Fri') {
    nextOpenWindow = 'Monday at 8:00 AM America/Chicago'
  } else {
    nextOpenWindow = 'Tomorrow at 8:00 AM America/Chicago'
  }

  const currentCtLabel = new Intl.DateTimeFormat('en-US', {
    timeZone: CT_TIMEZONE,
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(date)

  return { isOpenNow, currentCtLabel, nextOpenWindow }
}
