import { Control, FieldErrors, FieldValues } from 'react-hook-form'
import { IFormControl } from './types'
import { Suspense, lazy } from 'react'
import { RHFInput } from './RHFInput'
import { RHFSwitch } from './RHFSwitch'
import { RHFCheckbox } from './RHFCheckBox'
import { RHFSelect } from './RHFSelect'
import { RHFAutocomplete } from './RHFAutoComplete'
import { RHFDatePicker } from './RHFDatePicker/RHFDatePicker'
import { RHFFileInput } from './RHFFilePicker/RHFFilePicker'
import { RHFChipSelect } from './RHFChipSelect'
import classNames from 'classnames'

const DynamicCKEditor = lazy(() => import('./RHFCKEditor/RHFCKEditor'))

type UploadButtonProps = {
  handleUpload?: () => void
  uploadButtonLabel?: string
  showUploadButton?: boolean
}

interface IRHFFormBuilderProps<T extends FieldValues, InputNames extends string> {
  formControls: IFormControl<InputNames>[]
  control: Control<T>
  errors: FieldErrors<T>
  handleSubmit: () => void
  submitButtonLabel?: string
  hasRequiredFieldsLegend?: boolean
  isLoading?: boolean
  submitButton?: React.ReactNode
  children?: React.ReactNode
  formSpacing?: number
  containerClassName?: string
}

type Props<T extends FieldValues, InputNames extends string> = IRHFFormBuilderProps<T, InputNames> & UploadButtonProps

export const RHFFormBuilder = <T extends FieldValues, InputNames extends string>({
  formControls,
  control,
  errors,
  submitButton,
  handleSubmit,
  handleUpload,
  hasRequiredFieldsLegend,
  submitButtonLabel = 'Submit',
  uploadButtonLabel = 'Upload',
  showUploadButton = false,
  children,
  isLoading,
  containerClassName,
  formSpacing = 3
}: Props<T, InputNames>) => {
  return control ? (
    <form autoComplete='off' onSubmit={handleSubmit}>
      <div className={containerClassName ?? `grid grid-cols-12 gap-${formSpacing}`}>
        {formControls.map(item => {
          const label = item.label
          const labelPlaceholder = item.labelPlaceholder as string

          return (
            <div key={item.id} className={item.className ?? 'col-span-12 sm:col-span-6'}>
              {item.visible ? (
                <>
                  {item.type == 'textfield' ? (
                    <div>
                      <RHFInput
                        type={item.inputType ?? 'text'}
                        labelClassName={item.labelClassName}
                        fullWidth={item.fullWidth}
                        name={item.name}
                        rules={item.rules}
                        control={control}
                        label={label}
                        labelPlaceholder={labelPlaceholder}
                        ariaDescribedBy={item.ariaDescribedBy}
                        errors={errors}
                        icon={item.icon}
                        multiline={item.multiline}
                        rows={item.rows}
                        disabled={item.disabled}
                        requiredFieldSymbol={item.requiredFieldSymbol}
                        inputProps={item.inputProps}
                        copy={item.copy}
                        inputVariant={item.inputVariant}
                      />
                    </div>
                  ) : null}
                  {item.type == 'ckeditor' ? (
                    <div className='prose max-w-full'>
                      <label
                        htmlFor={item.name}
                        className={classNames(
                          'truncate w-full',
                          item.inputVariant === 'default'
                            ? 'text-[9px] xs:text-base text-text-secondary font-josefin -mb-1 xs:mb-2'
                            : null,
                          item.inputVariant === 'simple'
                            ? 'block text-sm font-medium leading-6 text-gray-900 dark:text-white'
                            : null,
                          item.labelClassName
                        )}
                      >
                        {label}
                        {typeof item.requiredFieldSymbol === 'string'
                          ? item.requiredFieldSymbol
                          : item.requiredFieldSymbol === true
                          ? ' *'
                          : null}
                      </label>
                      <Suspense
                        fallback={
                          <>
                            <div
                              className={`prose max-w-full mt-3 ${
                                item.maxHeightClassName?.skeletonMaxHeightClassName
                                  ? item.maxHeightClassName.skeletonMaxHeightClassName
                                  : 'h-80 lg:h-[135px]'
                              } bg-gray-200 rounded-xl animate-pulse`}
                            />
                          </>
                        }
                      >
                        <DynamicCKEditor
                          type={item.inputType ?? 'text'}
                          labelClassName={item.labelClassName}
                          maxHeightClassName={item.maxHeightClassName}
                          fullWidth={item.fullWidth}
                          name={item.name}
                          rules={item.rules}
                          /* @ts-ignore */
                          control={control}
                          label={label}
                          labelPlaceholder={labelPlaceholder}
                          ariaDescribedBy={item.ariaDescribedBy}
                          errors={errors}
                          icon={item.icon}
                          multiline={item.multiline}
                          rows={item.rows}
                          disabled={item.disabled}
                          requiredFieldSymbol={item.requiredFieldSymbol}
                          inputProps={item.inputProps}
                          copy={item.copy}
                          inputVariant={item.inputVariant}
                          disableFocus={item.disableFocus}
                        />
                      </Suspense>
                    </div>
                  ) : null}
                  {item.type === 'switch' ? (
                    <div>
                      <RHFSwitch
                        name={item.name}
                        control={control}
                        label={label}
                        fullWidth={item.fullWidth}
                        rules={item.rules}
                      />
                    </div>
                  ) : null}
                  {item.type === 'checkbox' ? (
                    <div>
                      <RHFCheckbox
                        control={control}
                        name={item.name}
                        id={item.id}
                        label={item.label}
                        rules={item.rules}
                        fullWidth={item.fullWidth}
                      />
                    </div>
                  ) : null}
                  {item.type === 'select' ? (
                    <div>
                      <RHFSelect
                        control={control}
                        errors={errors}
                        id={item.id}
                        label={item.label}
                        options={item.options!}
                        labelId={item.labelId as string}
                        name={item.name}
                        labelPlaceholder={item.labelPlaceholder}
                        inputProps={item.inputProps}
                      />
                    </div>
                  ) : null}
                  {item.type === 'chipselect' ? (
                    <div>
                      <RHFChipSelect
                        control={control}
                        errors={errors}
                        id={item.id}
                        label={item.label}
                        options={item.options!}
                        labelId={item.labelId as string}
                        name={item.name}
                      />
                    </div>
                  ) : null}
                  {item.type === 'autocomplete' ? (
                    <div>
                      <RHFAutocomplete
                        options={item.autocompleteOptions!}
                        fullWidth={item.fullWidth}
                        id={item.id}
                        name={item.name}
                        control={control}
                        labelPlaceholder={labelPlaceholder}
                        label={label}
                        errors={errors}
                        requiredFieldSymbol={item.requiredFieldSymbol}
                        readonly={item.readonly}
                        inputVariant={item.inputVariant}
                        labelClassName={item.labelClassName}
                        inputProps={item.inputProps}
                      />
                    </div>
                  ) : null}
                  {item.type === 'date' ? (
                    <div>
                      <RHFDatePicker
                        fullWidth={item.fullWidth}
                        name={item.name}
                        icon={item.icon}
                        disabled={item.disabled}
                        control={control}
                        label={label}
                        labelClassName={item.labelClassName}
                        ariaDescribedBy={item.ariaDescribedBy}
                        labelPlaceholder={labelPlaceholder}
                        errors={errors}
                        mask={item.mask}
                        requiredFieldSymbol={item.requiredFieldSymbol}
                        className={item.className}
                        inputProps={item.inputProps}
                        inputVariant={item.inputVariant}
                      />
                    </div>
                  ) : null}
                  {item.type === 'file' ? (
                    <div>
                      <RHFFileInput
                        id={item.id}
                        fullWidth={item.fullWidth}
                        name={item.name}
                        rules={item.rules}
                        control={control}
                        label={label}
                        errors={errors}
                        inputProps={item.inputProps}
                        disabled={item.disabled}
                        requiredFieldSymbol={item.requiredFieldSymbol}
                      />
                    </div>
                  ) : null}
                  {item.type === 'typography' ? (
                    <span className={`${item.inputProps?.className}`}>{item.label}</span>
                  ) : null}
                </>
              ) : null}

              {children ? <div className='grid grid-cols-12'>{children}</div> : null}
            </div>
          )
        })}
        {hasRequiredFieldsLegend ? (
          <div className='grid col-span-12 text-center -mb-4 mt-2 text-gray-500 '>
            <small>(*) The fields marked with an asterisk are mandatory</small>
          </div>
        ) : null}
        {submitButton || (
          <div className='flex mt-3 col-span-12 justify-center'>
            <button
              disabled={isLoading}
              type={'submit'}
              className={
                'whitespace-nowrap rounded-md bg-primary-rose disabled:bg-primary-rose-disabled px-14 py-2 text-sm font-josefin text-white shadow-sm hover:bg-primary-rose-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
              }
            >
              {submitButtonLabel}
            </button>
          </div>
        )}
        {showUploadButton && handleUpload ? (
          <div className='flex mt-4'>
            <button
              type='button'
              className='inline-flex items-center rounded-md bg-green-500 px-3 py-2 text-sm font-semibold text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500'
              onClick={handleUpload}
            >
              {uploadButtonLabel}
            </button>
          </div>
        ) : null}
      </div>
    </form>
  ) : null
}
