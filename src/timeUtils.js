// Convert date + time (ET) to MM/DD/YYYY HH:MM AM/PM string
// The bot expects ET timestamps

export function toETString(dateStr, timeStr) {
  // dateStr: "2026-03-03", timeStr: "12:00"
  if (!dateStr || !timeStr) return ''
  const [year, month, day] = dateStr.split('-')
  const [hour, min] = timeStr.split(':')
  const h = parseInt(hour)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  const mm = month.replace(/^0/, '')
  const dd = day.replace(/^0/, '')
  return `${mm}/${dd}/${year} ${h12}:${min} ${ampm}`
}

export function subtractOneHour(timeStr) {
  if (!timeStr) return ''
  const [hour, min] = timeStr.split(':').map(Number)
  const newHour = hour - 1 < 0 ? 23 : hour - 1
  return `${String(newHour).padStart(2, '0')}:${String(min).padStart(2, '0')}`
}

export function addThirtyMin(timeStr) {
  if (!timeStr) return ''
  const [hour, min] = timeStr.split(':').map(Number)
  const totalMin = hour * 60 + min + 30
  const newHour = Math.floor(totalMin / 60) % 24
  const newMin = totalMin % 60
  return `${String(newHour).padStart(2, '0')}:${String(newMin).padStart(2, '0')}`
}

export function endOfMonth(month, year) {
  // Returns last day of month at 11:59 PM
  const lastDay = new Date(year, MONTH_NUMS[month], 0).getDate()
  const mm = String(MONTH_NUMS[month]).padStart(2, '0')
  return `${mm}/${lastDay}/${year} 11:59 PM`
}

const MONTH_NUMS = {
  January: 1, February: 2, March: 3, April: 4, May: 5, June: 6,
  July: 7, August: 8, September: 9, October: 10, November: 11, December: 12,
}
