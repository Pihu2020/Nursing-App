export function MisdirectedRequestError(message: string, url: string) {
  console.log(`Client error 421 (Misdirected Request): ${message} at ${url}`)
}
