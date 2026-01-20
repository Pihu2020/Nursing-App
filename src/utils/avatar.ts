type Color = 'error' | 'warning' | 'info' | 'success' | 'primary'

function hashCode(input: string): number {
  let hash = 0
  if (input.length === 0) {
    return hash
  }
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash |= 0 // Convert to 32bit integer
  }

  return hash
}

export function getColorFromString(input: string): Color {
  const colors: Color[] = ['error', 'warning', 'info', 'success', 'primary']
  const hash = Math.abs(hashCode(input))
  const index = hash % colors.length

  return colors[index]
}

export function stringAvatar(name?: string) {
  if (!name) {
    return ''
  }

  const nameParts = name.split(/[ .]/)

  if (nameParts.length === 1) {
    return nameParts[0][0] + (nameParts[0][1] ?? '')
  }

  return `${nameParts[0][0]}${nameParts[1][0]}`
}
