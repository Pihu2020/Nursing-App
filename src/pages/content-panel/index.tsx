import { AccessLabel } from '@/components/shared/AccessLabel'
import { DashboardTextForm } from '@/components/web-admin/edit/DashboardText/DashboardTextForm'
import { NewsAddNewDialog } from '@/components/web-admin/edit/NewsForm/NewsAddNewDialog'
import { NewsForm } from '@/components/web-admin/edit/NewsForm/NewsForm'
import { useAppDispatch } from '@/store'
import { fetchDashboardContent } from '@/store/news/middleware/fetchDashboardContent'
import { useEffect } from 'react'

const ContentPanelPage = () => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchDashboardContent())
  }, [dispatch])

  return (
    <div className='lg:mt-32 mb-10 lg:mb-32'>
      <div className='flex flex-row mb-3 lg:mb-10 justify-between'>
        <div className='flex flex-col self-center'>
          <span className='font-josefin text-3xl font-bold mb-3'>Iowa Health Education Portal</span>
        </div>
        <AccessLabel label='Web Admin Portal' />
      </div>
      <div>
        <DashboardTextForm position='public_main' />
        {/* <NewsForm /> */}
        {/* <NewsAddNewDialog /> */}
        <DashboardTextForm position='public_footer' />
      </div>
    </div>
  )
}

ContentPanelPage.authGuard = true
ContentPanelPage.roleRequired = ['webadmin']

export default ContentPanelPage
