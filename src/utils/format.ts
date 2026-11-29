export const formatPrice = (value: number) => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`

export function pickupOptions(now = new Date()): string[] {
  const result = ['Как можно скорее']
  const start = new Date(now)
  start.setSeconds(0, 0)
  start.setMinutes(Math.ceil(start.getMinutes() / 15) * 15)
  for (let i = 1; i <= 8; i += 1) {
    const time = new Date(start.getTime() + i * 15 * 60_000)
    const day = time.toDateString() === now.toDateString() ? 'Сегодня' : 'Завтра'
    result.push(`${day}, ${time.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`)
  }
  return result
}

export function createCalendarFile(order: { id: string; pickupTime: string; total: number; items: { name: string; quantity: number }[] }) {
  const date = new Date(Date.now() + 30 * 60_000)
  if (order.pickupTime.startsWith('Сегодня,') || order.pickupTime.startsWith('Завтра,')) {
    const [hour, minute] = order.pickupTime.split(', ')[1].split(':').map(Number)
    if (order.pickupTime.startsWith('Завтра,')) date.setDate(date.getDate() + 1)
    date.setHours(hour, minute, 0, 0)
  }
  const end = new Date(date.getTime() + 30 * 60_000)
  const toStamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const summary = `Самовывоз BITE — ${order.total} ₽`
  const details = order.items.map((item) => `${item.name} × ${item.quantity}`).join(', ')
  const content = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BITE//RU', 'BEGIN:VEVENT',
    `UID:bite-${order.id}@bite.demo`, `DTSTAMP:${toStamp(new Date())}`, `DTSTART:${toStamp(date)}`, `DTEND:${toStamp(end)}`,
    `SUMMARY:${summary}`, `DESCRIPTION:${details}`, 'LOCATION:BITE — самовывоз', 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `bite-${order.id}.ics`
  link.click()
  URL.revokeObjectURL(url)
}
