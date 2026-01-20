const getPastDate = (days: number = 0, months: number = 0, years: number = 0): Date => {
  const date = new Date()
  date.setDate(date.getDate() - days)
  date.setMonth(date.getMonth() - months)
  date.setFullYear(date.getFullYear() - years)
  return date
}

export const daysInPast = (days: number = 0, months: number = 0, years: number = 0): number => {
  const currentDate = new Date()
  const pastDate = getPastDate(days, months, years)
  const MS_PER_DAY = 1000 * 60 * 60 * 24

  const differenceInTime = currentDate.getTime() - pastDate.getTime()
  const differenceInDays = Math.floor(differenceInTime / MS_PER_DAY)

  return differenceInDays
}
