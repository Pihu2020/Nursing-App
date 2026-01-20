export function isDefined<T>(source: T): boolean {
  return source !== null && source !== undefined
}

export function isEmptyString<T>(source: string): boolean {
  return source === ''
}
export function isNullOrEmptyString<T>(source: T): boolean {
  return !isDefined(source) || (typeof source === 'string' && isEmptyString(source))
}
