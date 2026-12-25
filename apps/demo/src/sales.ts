const june = [
  930, 1090, 1200, 1080, 1280, 1330, 1540, 1280, 1320, 1210,
  1050, 1230, 1350, 1270, 1450, 1700, 1600, 1440, 1540, 1440,
  1700, 1810, 2090, 1910, 2200, 2320, 2240, 2590, 2530, 2900,
]
const previousMonth = 43260

export const periods = [7, 14, 30] as const
export type Period = typeof periods[number]

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
export const money = dollars.format

function sum(values: number[]) {
  return values.reduce((total, amount) => total + amount, 0)
}

export function report(days: Period) {
  const values = june.slice(-days)
  const total = sum(values)
  const previous = days === 30 ? previousMonth : sum(june.slice(-2 * days, -days))
  const rows = values.map((revenue, index) => {
    const day = june.length - days + index + 1
    return { day, label: `Jun ${day}`, revenue }
  })
  const csv = ["date,revenue_usd", ...rows.map(({ day, revenue }) =>
    `2026-06-${String(day).padStart(2, "0")},${revenue}`)].join("\r\n")
  return { rows, total, growth: ((total / previous - 1) * 100).toFixed(1), csv }
}
