import { Icon } from '@iconify/react'
import React from 'react'

export interface IDataGridOptionsMenuProps {
  viewCallback?: (() => void) | null
  updateCallback?: (() => void) | null
  deleteCallback?: (() => void) | null
  copyCallback?: (() => void) | null
}

export const DataGridOptions: React.FC<IDataGridOptionsMenuProps> = ({
  viewCallback,
  updateCallback,
  deleteCallback,
  copyCallback
}) => {
  return (
    <div className='flex gap-3 ml-0 sm:ml-2 h-full items-center'>
      {deleteCallback && (
        <button type='button' className='text-gray-700 hover:text-gray-900' onClick={deleteCallback}>
          <Icon icon='bx:trash' fontSize={20} />
        </button>
      )}{' '}
      {updateCallback && (
        <button type='button' className='text-gray-700 hover:text-gray-900' onClick={updateCallback}>
          <Icon icon='lucide:file-edit' fontSize={20} />
        </button>
      )}
      {viewCallback && (
        <button type='button' className='text-gray-700 hover:text-gray-900' onClick={viewCallback}>
          <Icon icon='ph:eye-bold' fontSize={20} />
        </button>
      )}
      {copyCallback && (
        <button type='button' className='text-gray-700 hover:text-gray-900' onClick={copyCallback}>
          <Icon icon='bx:copy' fontSize={20} />
        </button>
      )}
    </div>
  )
}
