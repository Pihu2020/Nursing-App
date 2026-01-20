export function ServiceUnavailableError(message: string, url: string) {
  console.log(`Server error 503 (Service Unavailable): ${message} at ${url}`)
}
