import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { INewsState } from './types/INewsState'
import { fetchNews } from './middleware/fetchNews'
import { addNews } from './middleware/addNews'
import { deleteNews } from './middleware/deleteNews'
import { fetchDashboardContent } from './middleware/fetchDashboardContent'
import { createDashboardContent } from './middleware/createDashboardContent'
import { updateDashboardContent } from './middleware/updateDashboardContent'

const initialState: INewsState = {
  isLoading: false,
  data: [],
  error: false,
  addNewDialog: false,
  isLoadingDelete: false,
  isDeleteDialogOpen: false,
  selectedNewsId: null,
  isLoadingAddNews: false,
  dashboardLoading: false,
  isLoadingUpdateDashboardText: false,
  dashboardText: [],
  mapData: null
}

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    openAddNewsDialogAction: (state, action: PayloadAction<{ open: boolean }>) => {
      const { open } = action.payload

      state.addNewDialog = open

      return state
    },
    openDeleteNewsDialogAction: (state, action: PayloadAction<{ open: boolean; newsId: string | null }>) => {
      const { open, newsId } = action.payload

      state.isDeleteDialogOpen = open
      state.selectedNewsId = newsId

      return state
    }
  },
  extraReducers: builder => {
    builder.addCase(fetchNews.pending, state => {
      state.isLoading = true
      state.error = false
    })
    builder.addCase(fetchNews.fulfilled, (state, action) => {
      state.isLoading = false
      state.data = action.payload
    })
    builder.addCase(fetchNews.rejected, state => {
      state.isLoading = false
      state.error = true
    })

    // Add news
    builder.addCase(addNews.pending, state => {
      state.isLoadingAddNews = true
    })
    builder.addCase(addNews.fulfilled, (state, action) => {
      state.isLoadingAddNews = false
      state.addNewDialog = false
    })
    builder.addCase(addNews.rejected, state => {
      state.isLoadingAddNews = false
      state.addNewDialog = false
    })

    //Delete news
    builder.addCase(deleteNews.pending, state => {
      state.isLoadingDelete = true
    })
    builder.addCase(deleteNews.fulfilled, state => {
      state.isLoadingDelete = false
      state.isDeleteDialogOpen = false
    })
    builder.addCase(deleteNews.rejected, state => {
      state.isLoadingDelete = false
      state.isDeleteDialogOpen = false
    })

    //Fetch dashboard content
    builder.addCase(fetchDashboardContent.pending, state => {
      state.dashboardLoading = true
    })
    builder.addCase(fetchDashboardContent.fulfilled, (state, action) => {
      state.dashboardLoading = false
      state.dashboardText = [action.payload.public_main, action.payload.public_footer]
      state.mapData = action.payload.map
    })
    builder.addCase(fetchDashboardContent.rejected, state => {
      state.dashboardLoading = false
    })

    //Create dashboard content
    builder.addCase(createDashboardContent.pending, state => {
      state.isLoadingUpdateDashboardText = true
    })
    builder.addCase(createDashboardContent.fulfilled, (state, action) => {
      state.isLoadingUpdateDashboardText = false
    })
    builder.addCase(createDashboardContent.rejected, state => {
      state.isLoadingUpdateDashboardText = false
    })

    //Update dashboard content
    builder.addCase(updateDashboardContent.pending, state => {
      state.isLoadingUpdateDashboardText = true
    })
    builder.addCase(updateDashboardContent.fulfilled, (state, action) => {
      state.isLoadingUpdateDashboardText = false
    })
    builder.addCase(updateDashboardContent.rejected, state => {
      state.isLoadingUpdateDashboardText = false
    })
  }
})

export const { openAddNewsDialogAction, openDeleteNewsDialogAction } = newsSlice.actions

export default newsSlice.reducer
