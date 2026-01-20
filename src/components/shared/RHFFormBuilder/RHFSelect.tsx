import React, { HTMLAttributes } from 'react'
import { Control, FieldErrors, FieldValues, Controller } from 'react-hook-form'
import { Listbox, Transition } from '@headlessui/react'
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid'
import { classNames } from '@/utils/classNames'
import { getFormErrorByPath } from './utils'
import { RHFFormHelperError } from './RHFFormHelperError'

type SelectOptions = {
  label: string
  value: string
}[]

interface IRHFSelectProps<T extends FieldValues> {
  id: string
  name: string
  label: React.ReactNode
  labelPlaceholder?: string
  errors: FieldErrors<FieldValues>
  control: Control<T>
  options: SelectOptions
  labelId: string
  translateOptions?: boolean
  onCustomChange?: (data: { fieldName: string; value: string | string[] }) => void
  inputProps?: Partial<HTMLAttributes<HTMLInputElement>>
}

export const RHFSelect = <T extends FieldValues>({
  id,
  name,
  label,
  errors,
  control,
  options,
  labelId,
  labelPlaceholder,
  onCustomChange,
  inputProps
}: IRHFSelectProps<T>) => {
  const error = getFormErrorByPath(errors, name)

  return (
    <div>
      <Controller
        name={name}
        control={control as Control<FieldValues>}
        rules={{ required: true }}
        render={({ field: { value, onChange } }) => {
          return (
            <>
              <Listbox
                value={value ?? {}}
                onChange={
                  onCustomChange
                    ? elem => onCustomChange({ fieldName: name, value: elem.value })
                    : elem => onChange(elem)
                }
              >
                {({ open }) => (
                  <>
                    <Listbox.Label className='block text-sm font-medium leading-6 text-gray-900 ' id={labelId}>
                      {label}
                    </Listbox.Label>
                    <div className='relative mt-2'>
                      <Listbox.Button
                        className={classNames(
                          'relative w-full cursor-default bg-white py-1.5 pl-3 pr-10 text-left text-gray-900 shadow-sm ring-1 ring-inset focus:outline-none sm:text-sm sm:leading-6',
                          'rounded-md',
                          error !== undefined ? 'ring-red-500' : 'ring-text-secondary',
                          inputProps?.className
                        )}
                      >
                        <span className={`block truncate font-josefin ${value ? '' : 'text-text-secondary'}`}>
                          {value ? value.label : labelPlaceholder}
                        </span>
                        <span className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2'>
                          <ChevronDownIcon className='h-5 w-5 text-gray-400' aria-hidden='true' />
                        </span>
                      </Listbox.Button>
                      <Transition
                        show={open}
                        as={React.Fragment}
                        leave='transition ease-in duration-100'
                        leaveFrom='opacity-100'
                        leaveTo='opacity-0'
                      >
                        <Listbox.Options className='absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm '>
                          {options.map(option => (
                            <Listbox.Option
                              key={option.value}
                              className={({ active }) =>
                                classNames(
                                  active ? 'text-white bg-primary-rose text-white' : 'text-gray-900',
                                  'relative cursor-default select-none py-2 pl-3 pr-9 font-josefin'
                                )
                              }
                              value={option}
                            >
                              {({ active }) => {
                                let selected = value && value.value == option.value
                                return (
                                  <>
                                    <span
                                      className={classNames(
                                        selected ? 'font-semibold' : 'font-normal',
                                        'block truncate',
                                        active ? 'text-white' : ''
                                      )}
                                    >
                                      {option.label}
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
                                )
                              }}
                            </Listbox.Option>
                          ))}
                        </Listbox.Options>
                      </Transition>
                    </div>
                  </>
                )}
              </Listbox>
            </>
          )
        }}
      />
      <RHFFormHelperError name={name} error={error}></RHFFormHelperError>
    </div>
  )
}
