import { FileInput } from 'flowbite-react'
import { HTMLAttributes } from 'react'
import { Control, FieldErrors, FieldValues, RegisterOptions, Controller } from 'react-hook-form'
import { getFormErrorByPath } from '../utils'
import { RHFFormHelperError } from '../RHFFormHelperError'
import { getFilePickerTheme } from './theme'

interface IRHFFileInputProps<T extends FieldValues> {
  id: string
  name: string
  rules?: Omit<RegisterOptions<FieldValues, string>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>
  fullWidth?: boolean
  label: React.ReactNode
  control: Control<T>
  errors: FieldErrors<FieldValues>
  inputProps?: Partial<HTMLAttributes<HTMLInputElement>>
  disabled?: boolean
  requiredFieldSymbol?: boolean | string
}

export const RHFFileInput = <T extends FieldValues>({
  name,
  rules,
  fullWidth = true,
  label,
  control,
  errors,
  inputProps = {},
  disabled,
  requiredFieldSymbol,
  id
}: IRHFFileInputProps<T>) => {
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
        rules={rules}
        render={({ field: { onChange } }) => (
          <div className={`${fullWidth ? 'w-full' : null}`}>
            <label htmlFor={id} className='block text-sm font-medium leading-6 text-gray-900 '>
              {label}
              {labelSymbol}
            </label>
            <div className='mt-2'>
              <FileInput
                id={id}
                {...inputProps}
                disabled={disabled}
                onChange={ev => {
                  const file = ev.target.files ? ev.target.files[0] : ''
                  onChange(file)
                }}
                multiple
                theme={getFilePickerTheme(error)}
              />
            </div>
          </div>
        )}
      />
      <RHFFormHelperError error={error} name={name} />
    </div>
  )
}
