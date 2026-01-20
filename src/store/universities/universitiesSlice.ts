import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { IUniversitiesState } from './types/IUniversitiesState'
import { fetchUniversities } from './middleware/fetchUniversities'
import { fetchUniversity } from './middleware/fetchUniversity'
import { createUniversity } from './middleware/createUniversity'
import { IUniversity } from './types/IUniversity'
import { deleteUniversity } from './middleware/deleteUniversity'
import { updateUniversity } from './middleware/updateUniversity'
import { logout } from '../auth/middleware/logout'
//import { fetchDegrees } from './middleware/fetchDegreesAndTerms'
import { fetchFilteredUniversities } from './middleware/fetchFilteredUniversities'

const initialState: IUniversitiesState = {
  isLoadingFeed: false,
  error: false,
  data: {
    universities: null
  },
  total_count: 0,
  page: 0,
  selectedUniversity: null,
  isLoadingDetails: false,
  openAddNewCourseDialog: false,
  isLoadingCreateUpdateUniversity: false,
  isLoadingDeleteUniversity: false,
  isLoadingDeleteCourse: false,
  isLoadingUniversityCourses: false,
  isOpenDeleteCourseDialog: false,
  selectedCourse: null,
  openCreateUpdateUniversityDialog: false,
  isLoadingCreateUpdateCourse: false,
  openDeleteUniversityDialog: false,
  dialogType: null,
  degrees: null,
  isLoadingFilterForm: false
}

const universitiesSlice = createSlice({
  name: 'universities',
  initialState,
  reducers: {
    handleChangePaginationMode: (state, action: PayloadAction<{ page: number }>) => {
      state.page = action.payload.page
      return state
    },
    openAddCourseDialogAction: (state, action: PayloadAction<{ open: boolean }>) => {
      const { open } = action.payload

      state.openAddNewCourseDialog = open

      return state
    },
    openCreateUniversityDialogAction: (state, action: PayloadAction<{ open: boolean }>) => {
      const { open } = action.payload

      state.openCreateUpdateUniversityDialog = open
      state.dialogType = open ? 'create' : null

      return state
    },
    openDeleteUniversityDialogAction: (state, action: PayloadAction<{ open: boolean; university?: IUniversity }>) => {
      const { open, university } = action.payload

      state.openDeleteUniversityDialog = open
      state.selectedUniversity = open ? university! : null

      return state
    },
    openUpdateUniversityDialogAction: (state, action: PayloadAction<{ open: boolean; university?: IUniversity }>) => {
      const { open, university } = action.payload

      state.openCreateUpdateUniversityDialog = open

      state.selectedUniversity = open ? university! : null
      state.dialogType = open ? 'update' : null

      return state
    },
    openDeleteCourseDialogAction: (state, action: PayloadAction<{ open: boolean; courseId: string | null }>) => {
      const { open, courseId } = action.payload

      state.isOpenDeleteCourseDialog = open
      state.selectedCourse = open ? courseId : null
      return state
    }
  },
  extraReducers: builder => {
    builder.addCase(fetchUniversities.fulfilled, (state, action) => {
      state.data.universities = action.payload
      state.isLoadingFeed = false
    })
    builder.addCase(fetchUniversities.pending, state => {
      state.isLoadingFeed = true
      state.error = false
    })
    builder.addCase(fetchUniversities.rejected, state => {
      state.error = true
      state.isLoadingFeed = false
    })

    builder.addCase(fetchUniversity.fulfilled, (state, action) => {
      state.selectedUniversity = action.payload
      state.isLoadingDetails = false
    })
    builder.addCase(fetchUniversity.pending, state => {
      state.selectedUniversity = null
      state.isLoadingDetails = true
      state.error = false
    })
    builder.addCase(fetchUniversity.rejected, state => {
      state.error = true
      state.isLoadingDetails = false
    })

    // Create University
    builder.addCase(createUniversity.pending, state => {
      state.isLoadingCreateUpdateUniversity = true
    })
    builder.addCase(createUniversity.fulfilled, state => {
      state.isLoadingCreateUpdateUniversity = false
      state.openCreateUpdateUniversityDialog = false
    })
    builder.addCase(createUniversity.rejected, state => {
      state.isLoadingCreateUpdateUniversity = false
      state.openCreateUpdateUniversityDialog = false
    })

    // Update University
    builder.addCase(updateUniversity.pending, state => {
      state.isLoadingCreateUpdateUniversity = true
    })
    builder.addCase(updateUniversity.fulfilled, state => {
      state.isLoadingCreateUpdateUniversity = false
      state.openCreateUpdateUniversityDialog = false
    })
    builder.addCase(updateUniversity.rejected, state => {
      state.isLoadingCreateUpdateUniversity = false
      state.openCreateUpdateUniversityDialog = false
    })

    //  University Delete Logic
    builder.addCase(deleteUniversity.pending, state => {
      state.isLoadingDeleteUniversity = true
    })
    builder.addCase(deleteUniversity.fulfilled, state => {
      state.selectedUniversity = null
      state.openDeleteUniversityDialog = false
      state.isLoadingDeleteUniversity = false
    })
    builder.addCase(deleteUniversity.rejected, state => {
      state.selectedUniversity = null
      state.openDeleteUniversityDialog = false
      state.isLoadingDeleteUniversity = false
    })

    //Fetch   degrees
    // builder.addCase(fetchDegrees.fulfilled, (state, action) => {
    //   state.isLoadingFilterForm = false
    //   state.degrees = action.payload
    // })
    // builder.addCase(fetchDegrees.pending, state => {
    //   state.isLoadingFilterForm = true
    // })
    // builder.addCase(fetchDegrees.rejected, state => {
    //   state.isLoadingFilterForm = false
    //   state.degrees = null
    // })

    //Fetch filtered universities
    builder.addCase(fetchFilteredUniversities.fulfilled, (state, action) => {
      state.isLoadingFeed = false
      state.data.universities = action.payload.universities
      state.total_count = action.payload.count
    })
    builder.addCase(fetchFilteredUniversities.pending, state => {
      state.isLoadingFeed = true
    })
    builder.addCase(fetchFilteredUniversities.rejected, state => {
      state.isLoadingFeed = false
      state.error = true
    })

    // Logout
    builder.addCase(logout.fulfilled, state => {
      return initialState
    })
  }
})

export const {
  handleChangePaginationMode,
  openAddCourseDialogAction,
  openCreateUniversityDialogAction,
  openDeleteUniversityDialogAction,
  openUpdateUniversityDialogAction,
  openDeleteCourseDialogAction
} = universitiesSlice.actions

export default universitiesSlice.reducer
