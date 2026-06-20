/**
 * Custom React Hooks
 * Enterprise-grade hooks with proper TypeScript and best practices
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { getLocalStorage, setLocalStorage, removeLocalStorage, debounce } from '@/utils'

/**
 * Hook for form state management
 */
export function useFormState<T extends Record<string, any>>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value

    setValues((prev) => ({
      ...prev,
      [name]: finalValue,
    }))

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }))
  }, [])

  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name } = e.target
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }))
  }, [])

  const setFieldValue = useCallback((name: keyof T, value: any) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }))
  }, [])

  const setFieldError = useCallback((name: keyof T, error: string) => {
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }))
  }, [])

  const resetForm = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }, [initialValues])

  return {
    values,
    errors,
    touched,
    isSubmitting,
    setIsSubmitting,
    handleChange,
    handleBlur,
    setFieldValue,
    setFieldError,
    setErrors,
    resetForm,
  }
}

/**
 * Hook for managing async data
 */
export function useAsync<T, E = string>(
  asyncFunction: () => Promise<T>,
  immediate = true
) {
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle')
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<E | null>(null)

  const execute = useCallback(async () => {
    setStatus('pending')
    setData(null)
    setError(null)

    try {
      const response = await asyncFunction()
      setData(response)
      setStatus('success')
      return response
    } catch (err) {
      setError(err as E)
      setStatus('error')
      throw err
    }
  }, [asyncFunction])

  useEffect(() => {
    if (immediate) {
      execute()
    }
  }, [execute, immediate])

  return { execute, status, data, error }
}

/**
 * Hook for managing async requests with cleanup
 */
export function useFetch<T>(url: string | null, options?: RequestInit) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (!url) return

    const fetchData = async () => {
      abortControllerRef.current = new AbortController()
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(url, {
          ...options,
          signal: abortControllerRef.current.signal,
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const result = await response.json()
        setData(result)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    return () => {
      abortControllerRef.current?.abort()
    }
  }, [url, options])

  return { data, loading, error }
}

/**
 * Hook for managing local storage
 */
export function useLocalStorage<T>(key: string, initialValue?: T) {
  const [storedValue, setStoredValue] = useState<T | undefined>(() => {
    try {
      const item = getLocalStorage<T>(key)
      return item ?? initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  const setValue = useCallback(
    (value: T | ((val: T | undefined) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value
        setStoredValue(valueToStore)
        setLocalStorage(key, valueToStore)
      } catch (error) {
        console.error(error)
      }
    },
    [key, storedValue]
  )

  const removeValue = useCallback(() => {
    try {
      removeLocalStorage(key)
      setStoredValue(undefined)
    } catch (error) {
      console.error(error)
    }
  }, [key])

  return [storedValue, setValue, removeValue] as const
}

/**
 * Hook for debounced values
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}

/**
 * Hook for handling previous value
 */
export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>()

  useEffect(() => {
    ref.current = value
  }, [value])

  return ref.current
}

/**
 * Hook for managing window size
 */
export function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  })

  useEffect(() => {
    const handleResize = debounce(() => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }, 150)

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowSize
}

/**
 * Hook for media queries
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(query)
    setMatches(media.matches)

    const listener = () => setMatches(media.matches)
    media.addListener(listener)
    return () => media.removeListener(listener)
  }, [query])

  return matches
}

/**
 * Hook for checking if mobile
 */
export function useIsMobile(): boolean {
  return useMediaQuery('(max-width: 768px)')
}

/**
 * Hook for checking if tablet
 */
export function useIsTablet(): boolean {
  return useMediaQuery('(max-width: 1024px)')
}

/**
 * Hook for toggle state
 */
export function useToggle(initialValue: boolean = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = useCallback(() => {
    setValue((prev) => !prev)
  }, [])

  return [value, toggle, setValue] as const
}

/**
 * Hook for managing counter
 */
export function useCounter(initialValue: number = 0) {
  const [count, setCount] = useState(initialValue)

  const increment = useCallback(() => setCount((prev) => prev + 1), [])
  const decrement = useCallback(() => setCount((prev) => prev - 1), [])
  const reset = useCallback(() => setCount(initialValue), [initialValue])
  const set = useCallback((value: number) => setCount(value), [])

  return { count, increment, decrement, reset, set }
}

/**
 * Hook for managing multiple boolean states
 */
export function useMultiToggle(initialValues: Record<string, boolean> = {}) {
  const [values, setValues] = useState(initialValues)

  const toggle = useCallback((key: string) => {
    setValues((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }, [])

  const set = useCallback((key: string, value: boolean) => {
    setValues((prev) => ({
      ...prev,
      [key]: value,
    }))
  }, [])

  const reset = useCallback(() => {
    setValues(initialValues)
  }, [initialValues])

  return { values, toggle, set, reset }
}

/**
 * Hook for permission-based rendering
 */
export function useHasPermission(permissions: string[]) {
  const [userPermissions] = useState<string[]>([])

  useEffect(() => {
    // Fetch user permissions from context or API
    // This is a placeholder implementation
    const fetchPermissions = async () => {
      try {
        // const response = await getCurrentUserPermissions()
        // setUserPermissions(response.permissions)
      } catch (error) {
        console.error('Failed to fetch permissions:', error)
      }
    }

    fetchPermissions()
  }, [])

  return permissions.every((permission) => userPermissions.includes(permission))
}

/**
 * Hook for navigation with query state
 */
export function useNavigationState<T extends Record<string, any>>(initialState: T) {
  const navigate = useNavigate()
  const [state, setState] = useState<T>(initialState)

  const navigateWithState = useCallback(
    (path: string, newState?: Partial<T>) => {
      if (newState) {
        setState((prev) => ({ ...prev, ...newState }))
      }
      navigate(path, { state: newState || state })
    },
    [navigate, state]
  )

  return [state, navigateWithState] as const
}

/**
 * Hook for invalidating queries
 */
export function useInvalidateQueries(keys: string[]) {
  const queryClient = useQueryClient()

  const invalidate = useCallback(() => {
    keys.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: [key] })
    })
  }, [queryClient, keys])

  return invalidate
}
