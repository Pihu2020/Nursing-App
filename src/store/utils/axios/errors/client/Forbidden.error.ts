export function ForbiddenError(message: string, url: string) {
  console.log(`Client error 403 (Forbidden): ${message} at ${url}`)
}
