import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useThrottle } from './useThrotling'
import { FilterFormPayload } from '@/components/search-universities/FilterForm/filterFormValidation'

function useFilters() {
  const [filterValues, setFilterValues] = useState<FilterFormPayload | undefined>()
  const router = useRouter()

  const updateQuery = useThrottle((values: FilterFormPayload) => {
    const query = Object.fromEntries(
      Object.entries(values)
        .map(([key, value]) => [key, (value as any)?.value || value])
        .filter(([_, v]) => v != null && v !== '')
    )
    router.replace(
      {
        pathname: router.pathname,
        query: { ...query }
      },
      undefined,
      { shallow: true }
    )
  }, 350)

  useEffect(() => {
    if (filterValues) {
      updateQuery(filterValues)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterValues])

  return { filterValues, setFilterValues }
}

export default useFilters
