import { Combobox } from '@headlessui/react'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid'
import { useState } from 'react'
import { classNames } from '@/utils/classNames'
import { ILabelValue } from '@/utils/types'

interface IRHFAutocompleteProps {
  options: ILabelValue[]
  onChange: (value: string) => void
  value?: string | null
  placeholder?: string
  disabled?: boolean
}

export const Autocomplete = ({ options, placeholder, disabled, value, onChange }: IRHFAutocompleteProps) => {
  const [query, setQuery] = useState('')
  const [inputFocused, setInputFocused] = useState(false)

  const filteredOptions =
    query === ''
      ? options
      : options.filter(option => {
          return option.value.toLowerCase().includes(query.toLowerCase())
        })

  return (
    <div>
      <Combobox as={'div'} value={value || ''} onChange={onChange} disabled={disabled}>
        <div className='relative mt-2'>
          <Combobox.Input
            className={`w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 shadow-sm ring-1 ring-inset focus:ring-2 focus:ring-green-500 sm:text-sm sm:leading-6 bg-white `}
            onChange={event => setQuery(event.target.value)}
            displayValue={(option: string) => options.find(el => el.value === option)?.label as string}
            placeholder={placeholder}
            onFocus={() => {
              setInputFocused(true)
            }}
            onBlurCapture={() => setInputFocused(false)}
          />

          <Combobox.Button
            className={`absolute inset-y-0 right-0 border-y-[1px] border-r-[1px] ${
              inputFocused ? 'border-0' : ''
            } flex items-center rounded-r-md px-2 border-zinc-300 `}
          >
            <ChevronUpDownIcon className='h-5 w-5 text-gray-400' aria-hidden='true' />
          </Combobox.Button>

          {filteredOptions.length > 0 && (
            <Combobox.Options className='ring-1 ring-black/5 '>
              {filteredOptions.map(option => (
                <Combobox.Option
                  key={option.value}
                  value={option.value}
                  className={({ active }) =>
                    classNames(
                      'relative cursor-default select-none py-2 pl-3 pr-9',
                      active ? 'bg-green-500 text-white' : 'text-gray-900'
                    )
                  }
                >
                  {({ active, selected }) => (
                    <>
                      <span
                        className={classNames(
                          'block truncate text-gray-900 ',
                          selected ? 'font-semibold' : '',
                          active ? 'text-white' : ''
                        )}
                      >
                        {option.label}
                      </span>
                      {selected && (
                        <span
                          className={classNames(
                            'absolute inset-y-0 right-0 flex items-center pr-4',
                            active ? 'text-white' : 'text-green-500'
                          )}
                        >
                          <CheckIcon className='h-5 w-5' aria-hidden='true' />
                        </span>
                      )}
                    </>
                  )}
                </Combobox.Option>
              ))}
            </Combobox.Options>
          )}
        </div>
      </Combobox>
    </div>
  )
}
