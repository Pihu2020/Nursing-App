export function GenericHttpError(status: number, message: string, url: string) {
  console.log(`Generic http error ${status.toString()}: ${message} at ${url}`)
}
