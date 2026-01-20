import { UniversityInquireCard } from '@/components/my-profile/UniversityCard/UniversityInquireCard'
import { MyProfileCard } from '@/components/my-profile/MyProfileCard/MyProfileCard'
import React from 'react'

const MyProfilePage = () => {
  return (
    <div className='lg:mx-16 2xl:mx-32 mt-5 lg:mt-36 mb-32'>
      <MyProfileCard />
      <UniversityInquireCard />
    </div>
  )
}

MyProfilePage.authGuard = true

export default MyProfilePage
