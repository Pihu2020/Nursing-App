import React, { useRef } from 'react'
import { Control, Controller, FieldErrors, FieldValues, RegisterOptions } from 'react-hook-form'
import { getFormErrorByPath } from '../utils'
import { RHFFormHelperError } from '../RHFFormHelperError'
import { classNames } from '@/utils/classNames'
import { CKEditor } from '@ckeditor/ckeditor5-react'
import {
  ClassicEditor,
  Bold,
  Essentials,
  Italic,
  Mention,
  Heading,
  Undo,
  AutoLink,
  Link,
  Table,
  BlockQuote,
  Alignment,
  List
} from 'ckeditor5'
import 'ckeditor5/ckeditor5.css'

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
  maxHeightClassName?: {
    renderedMaxHeightClassName?: string
    skeletonMaxHeightClassName?: string
  }
  inputVariant?: 'default' | 'simple' | 'special'
  disableFocus?: boolean
}

const RHFCKEditor = <T extends FieldValues>({
  name,
  rules,
  ariaDescribedBy,
  label,
  labelClassName,
  control,
  errors,
  requiredFieldSymbol,
  inputProps,
  inputVariant = 'default',
  maxHeightClassName,
  disableFocus
}: IRHFInputProps<T>) => {
  const editorRef = useRef<CKEditor<ClassicEditor>>(null)
  const error = getFormErrorByPath(errors, name)

  const editorConfiguration = {
    toolbar: {
      items: [
        'undo',
        'redo',
        '|',
        'heading',
        'alignment',
        '|',
        'bold',
        'italic',
        'link',
        'bulletedList',
        'numberedList',
        '|',
        'blockQuote',
        'insertTable'
      ]
    },
    plugins: [Essentials, Bold, Italic, Mention, Heading, Undo, AutoLink, Link, Table, BlockQuote, Alignment, List],
    link: {
      addTargetToExternalLinks: true
    }
  }

  return (
    <div>
      <Controller
        name={name}
        control={control as Control<FieldValues>}
        rules={rules}
        render={({ field: { value, onChange } }) => (
          <>
            <div className={classNames(inputProps?.className)}>
              <CKEditor
                editor={ClassicEditor}
                id={name}
                data={value as string}
                config={editorConfiguration}
                onChange={(_event, editor) => {
                  const data = editor.getData()
                  console.log({ data })
                  onChange(data)
                }}
                onFocus={() => {
                  if (disableFocus) {
                    return
                  }

                  const element = (
                    (editorRef.current as any)?.domContainer?.current?.parentElement as HTMLDivElement
                  )?.querySelector('.ck-sticky-panel__content')

                  element?.classList.add('ck-toolbar-focused')
                }}
                onBlur={() => {
                  if (disableFocus) {
                    return
                  }

                  const element = (
                    (editorRef.current as any)?.domContainer?.current?.parentElement as HTMLDivElement
                  )?.querySelector('.ck-sticky-panel__content')

                  element?.classList.remove('ck-toolbar-focused')
                }}
                ref={editorRef}
                onReady={editor => {
                  editor.editing.view.change(writer => {
                    writer.addClass(
                      classNames(
                        maxHeightClassName?.renderedMaxHeightClassName ?? 'h-80 lg:h-[135px]',
                        '!overflow-auto'
                      ),
                      editor.editing.view.document.getRoot()!
                    )
                  })
                }}
              />
            </div>
            {ariaDescribedBy ? (
              <p className='mt-2 text-sm text-gray-500' id={`${name}-ariadescribedby`}>
                {ariaDescribedBy}
              </p>
            ) : null}
          </>
        )}
      />
      <RHFFormHelperError className={inputVariant === 'simple' ? 'text-start' : ''} error={error} name={name} />
    </div>
  )
}

export default RHFCKEditor
