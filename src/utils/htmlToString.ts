export function htmlToString(html?: string): string {
  if (!html) {
    return ''
  }

  // Create a temporary DOM element
  const tempElement: HTMLElement = document.createElement('div')

  // Assign the HTML to the temporary element
  tempElement.innerHTML = html

  // Use textContent or innerText to get the plain text
  return tempElement.textContent || tempElement.innerText || ''
}
