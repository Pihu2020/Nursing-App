import React from 'react'
import { DateRangeSelector } from './DateRangeSelector'

export const InquiriesDataGridToolbar: React.FC = () => {
  return (
    <div className='flex justify-between pt-6 pb-4 grow gap-5'>
      <h2 className='font-josefin font-semibold text-xl xs:text-2xl'>Inquires</h2>
      <DateRangeSelector />
    </div>
  )
}
