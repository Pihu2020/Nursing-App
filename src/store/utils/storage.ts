/**
 * Specialized storage to access the local storage.
 */
export class LocalStorage {
  /** Returns the number of key/value pairs. */
  get length(): number {
    return window.localStorage.length
  }
  /**
   * Removes all key/value pairs, if there are any.
   *
   * Dispatches a storage event on Window objects holding an equivalent Storage object.
   */
  clear(): void {
    window.localStorage.clear()
  }
  /** Returns the name of the nth key, or null if n is greater than or equal to the number of key/value pairs. */
  key(index: number): string | null {
    return window.localStorage.key(index)
  }

  /**
   * Set a local storage item
   * @param {string} key Key of the item to be persisted
   * @param {T} value Value to be stored
   * @param {boolean} override True wether can override the value, False otherwise
   */
  setItem<T>(key: string, value: T, override: boolean = true) {
    if (!override && this.getItem(key)) {
      return
    }
    let storageValue: any = value
    if (!(value === null || value === undefined || typeof value === 'string' || value instanceof String)) {
      storageValue = JSON.stringify(value)
    }
    window.localStorage.setItem(key, storageValue)
  }

  /**
   * Value from the local storage for the input key
   * @param {string} key of the item to be retrieved
   * @returns value from the local storage
   */
  getItem(key: string, parse: boolean = false) {
    if (typeof window === 'undefined') {
      return null
    }

    let value = window.localStorage.getItem(key)
    if (parse) {
      return value ? JSON.parse(value) : null
    }
    return value
  }

  /**
   * Remove value from the local storage by key
   * @param {string} key Key of the item to be removed
   */
  removeItem(key: string) {
    window.localStorage.removeItem(key)
  }
}
