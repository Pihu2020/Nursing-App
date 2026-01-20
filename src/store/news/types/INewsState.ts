import { ILocation } from '@/store/universities/types/ILocation'
import { IDashboardContent } from './IDashboardContent'
import { INews } from './INews'

export interface INewsState {
  isLoadingAddNews: boolean
  isLoading: boolean
  isLoadingDelete: boolean
  data: INews[] | null
  addNewDialog: boolean
  isDeleteDialogOpen: boolean
  selectedNewsId: string | null
  error: boolean
  dashboardText: IDashboardContent[]
  mapData: ILocation[] | null
  dashboardLoading: boolean
  isLoadingUpdateDashboardText: boolean
}
