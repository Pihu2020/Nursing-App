import { FlowbiteDatepickerTheme } from 'flowbite-react'
import { DeepPartial } from 'react-hook-form'
import { IFieldError } from '../utils'
import classNames from 'classnames'

export const getDatePickerTheme = ({
  error,
  fullWidth,
  className,
  inputVariant
}: {
  error: IFieldError
  fullWidth: boolean
  className?: string
  inputVariant?: 'simple' | 'default' | 'special'
}): DeepPartial<FlowbiteDatepickerTheme> => {
  return {
    root: {
      base: 'relative  items-center',
      input: {
        field: {
          icon: {
            base: 'absolute top-[5px] xs:top-1/2 xs:transform xs:-translate-y-1/2 left-3 xs:left-2.5',
            svg: 'w-5 h-auto fill-gray-500'
          },
          input: {
            base:
              inputVariant === 'default' || inputVariant === 'special'
                ? classNames(
                    `block 
                                  ${fullWidth ? 'w-full' : null} 
                                  !rounded-md !border-0 !text-stone
                                   !shadow-sm focus:!ring-0 !bg-light-input-background !py-3 !placeholder:text-stone !font-josefin !text-lg focus:!border-none`,
                    className
                  )
                : `block 
                        ${fullWidth ? 'w-full' : null} 
                        !rounded-md !border-0 !py-1.5 !text-gray-900 
                        ${error !== undefined ? 'ring-red-500' : 'ring-gray-300'}
                        !shadow-sm ring-1 ring-inset !bg-white !placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:!ring-primary-rose sm:text-sm sm:leading-6`
          }
        }
      }
    },
    popup: {
      root: {
        base: 'absolute top-10 z-50 block pt-2',
        inline: 'relative top-0 z-auto',
        inner: 'inline-block rounded-lg bg-white p-4 shadow-lg'
      },
      header: {
        base: '',
        title: 'px-2 py-3 text-center font-semibold text-gray-900',
        selectors: {
          base: 'mb-2 flex justify-between',
          button: {
            base: 'rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200',
            prev: '',
            next: '',
            view: ''
          }
        }
      },
      view: {
        base: 'p-1'
      },
      footer: {
        base: 'mt-2 flex space-x-2',
        button: {
          base: 'w-full rounded-lg px-5 py-2 text-center text-sm font-medium focus:ring-4 focus:ring-0  ',
          today: 'bg-primary-rose text-white hover:bg-primary-rose-hover',
          clear: 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-100'
        }
      }
    },
    views: {
      days: {
        header: {
          base: 'mb-1 grid grid-cols-7',
          title: 'h-6 text-center text-sm font-medium leading-6 text-gray-500'
        },
        items: {
          base: 'grid w-64 grid-cols-7',
          item: {
            base: 'block flex-1 cursor-pointer rounded-lg border-0 text-center text-sm font-semibold leading-9 text-gray-900 hover:bg-gray-100 ',
            selected: 'bg-primary-rose text-white hover:bg-primary-rose-hover',
            disabled: 'text-gray-500'
          }
        }
      },
      months: {
        items: {
          base: 'grid w-64 grid-cols-4',
          item: {
            base: 'block flex-1 cursor-pointer rounded-lg border-0 text-center text-sm font-semibold leading-9 text-gray-900 hover:bg-gray-100',
            selected: 'bg-primary-rose text-white hover:bg-primary-rose-hover',
            disabled: 'text-gray-500'
          }
        }
      },
      years: {
        items: {
          base: 'grid w-64 grid-cols-4',
          item: {
            base: 'block flex-1 cursor-pointer rounded-lg border-0 text-center text-sm font-semibold leading-9 text-gray-900 hover:bg-gray-100',
            selected: 'bg-primary-rose text-white hover:bg-primary-rose-hover',
            disabled: 'text-gray-500'
          }
        }
      },
      decades: {
        items: {
          base: 'grid w-64 grid-cols-4',
          item: {
            base: 'block flex-1 cursor-pointer rounded-lg border-0 text-center text-sm font-semibold leading-9  text-gray-900 hover:bg-gray-100',
            selected: 'bg-primary-rose text-white hover:bg-primary-rose-hover',
            disabled: 'text-gray-500'
          }
        }
      }
    }
  }
}
