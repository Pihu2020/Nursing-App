export function UnprocessableEntitiyError(message: string, url: string) {
  console.log(`Client error 422 (Unprocessable Entitiy): ${message} at ${url}`)
}
