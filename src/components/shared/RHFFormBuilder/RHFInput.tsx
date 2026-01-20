import { Control, Controller, FieldErrors, FieldValues, RegisterOptions, useForm } from 'react-hook-form'
import { IFieldError, getFormErrorByPath } from './utils'
import { Icon } from '@iconify/react'
import { RHFFormHelperError } from './RHFFormHelperError'
import { CopyButton } from '../CopyButton'
import { classNames } from '@/utils/classNames'
import { useEffect, useRef } from 'react'

interface IRHFInputProps<T extends FieldValues> {
  name: string
  icon?: string
  rules?: Omit<RegisterOptions<FieldValues, string>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>
  fullWidth?: boolean
  ariaDescribedBy?: string
  label: React.ReactNode
  labelPlaceholder: string
  labelClassName?: string
  control: Control<T>
  errors: FieldErrors<FieldValues>
  type?: React.InputHTMLAttributes<unknown>['type']
  multiline?: boolean
  rows?: string | number
  disabled?: boolean
  requiredFieldSymbol?: boolean | string
  inputProps?: Partial<React.HTMLAttributes<HTMLInputElement>>
  copy?: boolean
  inputVariant?: 'default' | 'simple' | 'special'
}

export const RHFInput = <T extends FieldValues>({
  name,
  rules,
  fullWidth = true,
  ariaDescribedBy,
  label,
  labelClassName,
  labelPlaceholder,
  control,
  errors,
  icon,
  multiline,
  rows,
  disabled,
  type = 'text',
  requiredFieldSymbol,
  inputProps,
  copy,
  inputVariant = 'default'
}: IRHFInputProps<T>) => {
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
        render={({ field: { value, onChange } }) => (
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
            {type !== 'textarea' ? (
              <RHFRenderedInput
                icon={icon}
                disabled={disabled}
                type={type}
                value={value}
                onChange={onChange}
                inputProps={inputProps}
                name={name}
                inputVariant={inputVariant}
                fullWidth={fullWidth}
                error={error}
                labelPlaceholder={labelPlaceholder}
                copy={copy}
              />
            ) : (
              <RHFRenderedTextarea
                error={error}
                onChange={onChange}
                value={value}
                inputProps={inputProps}
                name={name}
                inputVariant={inputVariant}
                fullWidth={fullWidth}
                labelPlaceholder={labelPlaceholder}
                icon={icon}
                multiline={multiline}
                rows={rows}
                disabled={disabled}
                type={type}
              />
            )}
            {ariaDescribedBy ? (
              <p className='mt-2 text-sm text-gray-500' id={`${name}-ariadescribedby`}>
                {ariaDescribedBy}
              </p>
            ) : null}
          </div>
        )}
      />
      <RHFFormHelperError className={inputVariant === 'simple' ? 'text-start' : ''} error={error} name={name} />
    </div>
  )
}

const RHFRenderedInput = <T extends FieldValues>({
  icon,
  disabled,
  type,
  value,
  onChange,
  inputProps,
  name,
  inputVariant,
  fullWidth,
  error,
  labelPlaceholder,
  copy
}: Partial<IRHFInputProps<T>> & { value: any; onChange: (...event: any[]) => void; error: IFieldError }) => {
  return (
    <div className={`${icon ? 'relative rounded-md shadow-sm' : null} mt-2 flex flex-row justify-between`}>
      {icon ? (
        <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
          <Icon className='w-4' icon={icon} aria-hidden='true' />
        </div>
      ) : null}
      <input
        disabled={disabled}
        type={type}
        name={name}
        id={name}
        value={value || ''}
        onChange={event => {
          const newValue = event.target.value
          if (type === 'number') {
            onChange(newValue === '' ? '' : +newValue)
          } else {
            onChange(newValue)
          }
        }}
        {...inputProps}
        className={
          inputVariant === 'default' || inputVariant === 'special'
            ? classNames(
                `block 
                        ${fullWidth ? 'w-full' : null} 
                        rounded-md border-0 text-stone
                        ${icon ? 'pl-10' : null} 
                        ${error !== undefined ? 'ring-red-500' : ''}
                        shadow-sm focus:ring-0 bg-light-input-background px-6 py-5 placeholder:text-stone font-josefin`,
                inputProps?.className
              )
            : `block 
                        ${fullWidth ? 'w-full' : null} 
                        rounded-md border-0 py-1.5 text-gray-900 
                        ${icon ? 'pl-10' : null} 
                        ${error !== undefined ? 'ring-red-500' : 'ring-gray-300 dark:ring-zinc-700'}
                        shadow-sm ring-1 ring-inset bg-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-rose sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:placeholder-gray-400 dark:text-white  dark:focus:border-blue-500`
        }
        placeholder={labelPlaceholder}
      />
      {copy ? (
        <div className='absolute inset-y-0 right-0 flex items-center pr-3'>
          <CopyButton content={value} />
        </div>
      ) : null}
    </div>
  )
}

const RHFRenderedTextarea = <T extends FieldValues>({
  name,
  fullWidth = true,
  labelPlaceholder,
  icon,
  multiline,
  rows,
  disabled,
  inputProps,
  inputVariant,
  value,
  onChange,
  error
}: Partial<IRHFInputProps<T>> & { value: any; onChange: (...event: any[]) => void; error: IFieldError }) => {
  const textArea = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    fitContent()
  }, [value])

  const fitContent = () => {
    if (textArea.current) {
      textArea.current.style.height = 'auto'
      textArea.current.style.height = `${textArea.current.scrollHeight + 10}px`
    }
  }

  useEffect(() => {
    return () => {
      window.removeEventListener('resize', fitContent)
    }
  }, [])

  window.addEventListener('resize', fitContent)

  return (
    <div>
      <div className='mt-2'>
        <textarea
          ref={textArea}
          disabled={disabled}
          rows={typeof rows == 'string' ? (rows as unknown as number) : rows}
          aria-multiline={multiline}
          name={name}
          value={value}
          style={{ resize: 'none' }}
          //@ts-ignore
          onChange={event => {
            fitContent()
            onChange(event.target.value)
          }}
          id={name}
          {...inputProps}
          className={
            inputVariant === 'default' || inputVariant === 'special'
              ? classNames(
                  `block 
                          ${fullWidth ? 'w-full' : null} 
                          rounded-md border-0 text-stone placeholder:text-stone
                          ${icon ? 'pl-10' : null} 
                          ${error !== undefined ? 'ring-red-500' : ''}
                          shadow-sm font-josefin`,
                  inputProps?.className
                )
              : `block 
          ${fullWidth ? 'w-full' : null} 
          rounded-md border-0 py-1.5 text-gray-900 
          ${icon ? 'pl-10' : null} 
          ${error !== undefined ? 'ring-red-500' : 'ring-gray-300 dark:ring-zinc-700'}
          shadow-sm ring-1 ring-inset bg-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-rose sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:placeholder-gray-400 dark:text-white  dark:focus:border-blue-500`
          }
          placeholder={labelPlaceholder}
        />
      </div>
    </div>
  )
}
