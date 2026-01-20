import { Control, FieldErrors, FieldValues, RegisterOptions, Controller } from 'react-hook-form'
import { getFormErrorByPath } from './utils'
import { RHFFormHelperError } from './RHFFormHelperError'
import { Combobox } from '@headlessui/react'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid'
import { useState } from 'react'
import { classNames } from '@/utils/classNames'
import { ILabelValue } from '@/utils/types'

export interface AutocompleteOption {
  label: string
  value: string
}

interface IRHFAutocompleteProps<T extends FieldValues> {
  name: string
  inputProps?: Partial<React.HTMLAttributes<HTMLInputElement>>
  id: string
  labelClassName?: string
  options: AutocompleteOption[]
  fullWidth?: boolean
  control: Control<T>
  rules?: Omit<RegisterOptions<FieldValues, string>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>
  label: React.ReactNode
  labelPlaceholder: string
  errors: FieldErrors<FieldValues>
  requiredFieldSymbol?: boolean | string
  reflection?: boolean
  readonly?: boolean
  inputVariant?: 'default' | 'simple' | 'special'
}

export const RHFAutocomplete = <T extends FieldValues>({
  name,
  id,
  options,
  fullWidth = true,
  control,
  rules,
  label,
  errors,
  labelPlaceholder,
  requiredFieldSymbol,
  readonly,
  inputVariant = 'default',
  inputProps,
  labelClassName
}: IRHFAutocompleteProps<T>) => {
  const error = getFormErrorByPath(errors, name)
  const [query, setQuery] = useState('')
  const [inputFocused, setInputFocused] = useState(false)

  let labelSymbol: string
  if (requiredFieldSymbol) {
    if (typeof requiredFieldSymbol === 'string') {
      labelSymbol = ` ${requiredFieldSymbol}`
    } else if (typeof requiredFieldSymbol === 'boolean') {
      labelSymbol = ' *'
    }
  }

  const filteredOptions =
    query === ''
      ? options
      : options.filter(option => {
          return option.label.toLowerCase().includes(query.toLowerCase())
        })

  return (
    <div>
      <Controller
        name={name}
        control={control as Control<FieldValues>}
        rules={rules}
        render={({ field: { value, onChange } }) => {
          return (
            <div className={`${fullWidth ? 'w-full' : null}`}>
              <Combobox
                as={'div'}
                value={value || ''}
                onChange={onChange}
                disabled={readonly ? readonly : undefined}
                id={id}
                className={'relative'}
              >
                <Combobox.Label
                  className={classNames(labelClassName, 'block text-sm font-medium leading-6 text-gray-900 ')}
                >
                  {label}
                  {labelSymbol}
                </Combobox.Label>
                <div className='relative mt-2'>
                  <Combobox.Input
                    className={
                      inputVariant === 'default' || inputVariant === 'special'
                        ? classNames(
                            `block 
                                ${fullWidth ? 'w-full' : null} 
                                rounded-md border-0 text-stone
                                ${error ? 'ring-red-500' : ''}

                                shadow-sm focus:ring-0 bg-light-input-background px-6 py-5 placeholder:text-stone font-josefin`,
                            inputProps?.className
                          )
                        : `w-full rounded-md border-0 bg-grey-50 py-1.5 pl-3 pr-10 text-gray-900 placeholder-gray-400 shadow-sm ring-1 ring-inset focus:ring-2 focus:ring-primary-rose sm:text-sm sm:leading-6 ${
                            error !== undefined ? 'ring-red-500' : 'ring-gray-300 '
                          }`
                    }
                    onChange={event => setQuery(event.target.value)}
                    displayValue={(option: string) => options.find(el => el.value === option)?.label as string}
                    placeholder={labelPlaceholder}
                    onFocus={() => {
                      setInputFocused(true)
                    }}
                    onBlurCapture={() => setInputFocused(false)}
                  />

                  <Combobox.Button
                    className={`absolute inset-y-0 right-0 border-y-[1px] border-r-[1px] ${
                      inputFocused ? '!border-0' : ''
                    } bg-grey-50 flex items-center rounded-r-md px-2 ${
                      error !== undefined
                        ? 'border-red-500'
                        : inputVariant === 'simple'
                        ? 'border-zinc-300'
                        : '!border-0'
                    }`}
                  >
                    <ChevronUpDownIcon className='h-5 w-5 text-gray-400' aria-hidden='true' />
                  </Combobox.Button>

                  {filteredOptions.length > 0 && (
                    <Combobox.Options className='absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm '>
                      {filteredOptions.map(option => (
                        <Combobox.Option
                          key={option.value}
                          value={option.value}
                          className={({ active }) =>
                            classNames(
                              'relative cursor-default select-none py-2 pl-3 pr-9',
                              active ? 'bg-primary-rose text-white' : 'text-gray-900'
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
                                    active ? 'text-white' : 'text-primary-rose'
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
        }}
      />
      <RHFFormHelperError className={inputVariant === 'simple' ? 'text-start' : ''} error={error} name={name} />
    </div>
  )
}
