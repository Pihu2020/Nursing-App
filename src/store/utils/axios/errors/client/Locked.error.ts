export function LockedError(message: string, url: string) {
  console.log(`Client error 423 (Locked): ${message} at ${url}`)
}
