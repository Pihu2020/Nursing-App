export function InternalServerError(message: string, url: string) {
  console.log(`Server error 500 (Internal Server Error): ${message} at ${url}`)
}
