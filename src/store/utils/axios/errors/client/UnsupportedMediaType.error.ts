export function UnsupportedMediaTypeError(message: string, url: string) {
  console.log(`Client error 415 (Unsupported Media Type): ${message} at ${url}`)
}
