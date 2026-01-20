import { Fragment, useState } from 'react'
import { Listbox, Transition } from '@headlessui/react'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid'
import { classNames } from '@/utils/classNames'
import { useAgGrid } from '@/providers/ag-grid'
import { useColumnFilters } from '@/providers/useColumnFilters'
import { daysInPast } from '@/utils/getPastDate'

export const DateRangeSelector: React.FC = () => {
  const { gridApiRef } = useAgGrid()
  const filters = useColumnFilters('inquires')

  const dateRangeSelectorOptions = [
    { label: '7 days', value: daysInPast(7) },
    { label: '30 days', value: daysInPast(30) },
    { label: '6 months', value: daysInPast(0, 6) },
    { label: '1 year', value: daysInPast(0, 0, 1) }
  ]

  const setDateFilter = (days: number) => {
    const filterModel = {
      type: 'equals',
      filterType: 'number',
      filter: days
    }

    gridApiRef.inquires?.setColumnFilterModel('date', filterModel)
    gridApiRef.inquires?.onFilterChanged()
  }

  const selectedDateFrom = filters.date?.filter ?? 7
  const selectedOptionLabel = dateRangeSelectorOptions.find(el => el.value === selectedDateFrom)?.label

  return (
    <Listbox value={selectedDateFrom} onChange={setDateFilter}>
      {({ open }) => (
        <div className='relative mr-5 w-[150px]'>
          <Listbox.Button className='relative w-full cursor-default bg-white ring-1 ring-gray-200 rounded-2xl py-1.5 outline-none'>
            <span className='block truncate font-medium text-sm'>Last {selectedOptionLabel}</span>
            <span className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2'>
              <ChevronUpDownIcon className='h-5 w-5 text-gray-400' aria-hidden='true' />
            </span>
          </Listbox.Button>

          <Transition
            show={open}
            as={Fragment}
            leave='transition ease-in duration-100'
            leaveFrom='opacity-100'
            leaveTo='opacity-0'
          >
            <Listbox.Options className='absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white shadow-md outline-none'>
              {dateRangeSelectorOptions.map(option => (
                <Listbox.Option
                  key={option.value}
                  className={({ active }) =>
                    classNames(
                      active ? 'bg-primary-rose text-white' : 'text-gray-900 ',
                      'relative cursor-default select-none py-2 pl-3 pr-9'
                    )
                  }
                  value={option.value}
                >
                  {({ selected, active }) => (
                    <>
                      <span
                        className={classNames(selected ? 'font-semibold' : 'font-normal', 'block truncate font-medium')}
                      >
                        Last {option.label}
                      </span>

                      {selected ? (
                        <span
                          className={classNames(
                            active ? 'text-white' : 'text-primary-rose',
                            'absolute inset-y-0 right-0 flex items-center pr-4'
                          )}
                        >
                          <CheckIcon className='h-5 w-5' aria-hidden='true' />
                        </span>
                      ) : null}
                    </>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      )}
    </Listbox>
  )
}
