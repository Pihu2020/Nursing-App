import { CSSProperties, HTMLAttributes } from 'react'
import { FieldValues, RegisterOptions } from 'react-hook-form'
import { AutocompleteOption } from './RHFAutoComplete'

export interface IFormControl<InputNames extends string> {
  type:
    | 'autocomplete'
    | 'select'
    | 'chipselect'
    | 'textfield'
    | 'date'
    | 'switch'
    | 'typography'
    | 'checkbox'
    | 'file'
    | 'button'
    | 'ckeditor'
  id: InputNames
  name: InputNames
  visible: boolean
  multiline?: boolean
  rows?: number | string
  mask?: string
  icon?: string
  label?: React.ReactNode
  labelId?: string
  multiple?: boolean
  inputType?: string
  fullWidth?: boolean
  textContent?: string
  disableFocus?: boolean
  autoComplete?: boolean
  autoHighlight?: boolean
  labelClassName?: string
  ariaDescribedBy?: string
  labelPlaceholder?: string
  translateOptions?: boolean
  maxHeightClassName?: {
    renderedMaxHeightClassName?: string
    skeletonMaxHeightClassName?: string
  }
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  style?: CSSProperties
  inputProps?: Partial<HTMLAttributes<HTMLInputElement>> & { readOnly?: boolean }
  options?: { value: string; label: string }[]
  autocompleteOptions?: AutocompleteOption[]
  disabled?: boolean
  rules?: Omit<RegisterOptions<FieldValues, string>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>
  requiredFieldSymbol?: boolean | string
  onClick?: () => void
  buttonVariant?: 'outline'
  buttonColor?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning'
  readonly?: boolean
  className?: string
  height?: string
  language?: string
  copy?: boolean
  inputVariant?: 'default' | 'simple' | 'special'
}

export type IFormDefinition<InputNames extends string> = IFormControl<InputNames>[]

export type FlattenKeys<T> = T extends object
  ? NonNullable<
      {
        [K in keyof T]: K extends string
          ? T[K] extends object
            ? `${K & string}.${FlattenKeys<T[K]>}`
            : (K & string) | undefined
          : never
      }[keyof T]
    >
  : ''
