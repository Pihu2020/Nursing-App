import { useCallback, useRef } from 'react'

export function useThrottle<T extends (...args: any[]) => void>(callback: T, delay: number): T {
  const lastCall = useRef(0)
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  return useCallback(
    (...args: Parameters<T>) => {
      const now = new Date().getTime()
      if (now - lastCall.current < delay) {
        if (timeout.current) {
          clearTimeout(timeout.current)
        }
        timeout.current = setTimeout(() => {
          lastCall.current = now
          callback(...args)
        }, delay)
      } else {
        lastCall.current = now
        callback(...args)
      }
    },
    [callback, delay]
  ) as T
}
