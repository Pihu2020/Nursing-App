import { Control, FieldErrors, FieldValues, Controller } from 'react-hook-form'
import { Datepicker } from 'flowbite-react'
import { getFormErrorByPath } from '../utils'
import { RHFFormHelperError } from '../RHFFormHelperError'
import { getDatePickerTheme } from './theme'
import classNames from 'classnames'
import { HTMLAttributes } from 'react'
import dayjs from 'dayjs'

interface IRHFDatePickerProps<T extends FieldValues> {
  name: string
  icon?: string
  fullWidth?: boolean
  disabled?: boolean
  mask?: string
  ariaDescribedBy?: string
  label: React.ReactNode
  labelClassName?: string
  control: Control<T>
  errors: FieldErrors<FieldValues>
  requiredFieldSymbol?: boolean | string
  className?: string
  labelPlaceholder?: string
  inputVariant?: 'simple' | 'default' | 'special'
  inputProps?: Partial<HTMLAttributes<HTMLInputElement>>
}

export const RHFDatePicker = <T extends FieldValues>({
  name,
  fullWidth = true,
  ariaDescribedBy,
  label,
  labelClassName,
  control,
  errors,
  requiredFieldSymbol,
  disabled,
  className,
  inputProps,
  labelPlaceholder,
  inputVariant = 'default'
}: IRHFDatePickerProps<T>) => {
  const error = getFormErrorByPath(errors, name)

  let labelSymbol: string
  if (requiredFieldSymbol) {
    if (typeof requiredFieldSymbol === 'string') {
      labelSymbol = ` ${requiredFieldSymbol}`
    } else if (typeof requiredFieldSymbol === 'boolean') {
      labelSymbol = ' *'
    }
  }

  return (
    <div>
      <Controller
        name={name}
        control={control as Control<FieldValues>}
        rules={{ required: true }}
        render={({ field: { value, onChange } }) => {
          return (
            <div>
              {(inputVariant === 'simple' || inputVariant === 'special') && (
                <label
                  htmlFor={name}
                  className={classNames(
                    'block text-sm font-medium leading-6 text-gray-900 dark:text-white',
                    labelClassName
                  )}
                >
                  {label}
                  {labelSymbol}
                </label>
              )}
              <div className={`mt-2 ${fullWidth ? 'w-full' : null}`}>
                <Datepicker
                  autoHide
                  onSelectedDateChanged={e => {
                    const date = dayjs(e).format('YYYY-MM-DD')
                    onChange(date)
                  }}
                  value={value ? dayjs(value).format('MMM DD, YYYY') : ''}
                  aria-describedby={ariaDescribedBy}
                  disabled={disabled}
                  theme={getDatePickerTheme({ error, fullWidth, className: inputProps?.className, inputVariant })}
                  placeholder={labelPlaceholder ?? 'Select date'}
                  showClearButton={false}
                  showTodayButton={false}
                />
              </div>
            </div>
          )
        }}
      />
      <RHFFormHelperError error={error} name={name} />
    </div>
  )
}
