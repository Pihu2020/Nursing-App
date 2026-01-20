import { RootState } from '@/store'
import { useSelector } from 'react-redux'
import { OverviewCard } from './OverviewCard'
import { OverviewCardSkeleton } from './OverviewCardSkeleton'

export const UniversityOverview = () => {
  const isLoading = useSelector((state: RootState) => state.universities.isLoadingDetails)
  const selectedUniversity = useSelector((state: RootState) => state.universities.selectedUniversity)

  return <div>{isLoading || !selectedUniversity ? <OverviewCardSkeleton /> : <OverviewCard />}</div>
}
