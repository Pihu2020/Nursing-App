import { IUniversity } from './IUniversity'

export interface IUniversitiesState {
  isLoadingFeed: boolean
  error: boolean
  data: {
    universities: IUniversity[] | null
  }
  total_count: number
  page: number
  selectedUniversity: IUniversity | null
  isLoadingDetails: boolean
  openAddNewCourseDialog: boolean
  isLoadingCreateUpdateUniversity: boolean
  isLoadingDeleteUniversity: boolean
  isLoadingDeleteCourse: boolean
  isOpenDeleteCourseDialog: boolean
  selectedCourse: string | null
  isLoadingCreateUpdateCourse: boolean
  isLoadingUniversityCourses: boolean
  openCreateUpdateUniversityDialog: boolean
  openDeleteUniversityDialog: boolean
  dialogType: 'create' | 'update' | null
  degrees: string[] | null
  isLoadingFilterForm: boolean
}
