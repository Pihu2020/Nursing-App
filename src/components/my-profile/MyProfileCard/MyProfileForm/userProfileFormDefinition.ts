import { IFormDefinition } from '@/components/shared/RHFFormBuilder/types'
import { MyProfileFormPayload } from './myProfileFormValidation'

export const userProfileFormDefinition: IFormDefinition<keyof MyProfileFormPayload> = [
  {
    type: 'textfield',
    inputVariant: 'special',
    name: 'first_name',
    id: 'first_name',
    label: 'First Name',
    labelPlaceholder: 'First Name',
    labelClassName: 'flex w-full justify-center xs:justify-start',
    labelId: 'first_name',
    visible: true,
    requiredFieldSymbol: true,
    className: 'col-span-2 xs:col-span-1',
    inputProps: {
      className: '!py-1 xs:!py-3 !px-2 xs:!px-6 text-xs xs:text-lg -mt-1 xs:mt-0'
    }
  },
  {
    type: 'textfield',
    inputVariant: 'special',
    name: 'last_name',
    id: 'last_name',
    label: 'Last Name',
    labelPlaceholder: 'Last Name',
    labelClassName: 'flex w-full justify-center xs:justify-start',
    labelId: 'last_name',
    visible: true,
    requiredFieldSymbol: true,
    className: 'col-span-2 xs:col-span-1',
    inputProps: {
      className: '!py-1 xs:!py-3 !px-2 xs:!px-6 text-xs xs:text-lg -mt-1 xs:mt-0'
    }
  },

  {
    type: 'autocomplete',
    autocompleteOptions: [
      { label: 'Fall', value: 'fall' },
      { label: 'Spring', value: 'spring' },
      { label: 'Summer', value: 'summer' }
    ],
    name: 'program_start_date',
    id: 'program_start_date',
    label: 'Program Start Date',
    labelPlaceholder: 'Program Start Date',
    labelClassName: 'flex w-full justify-center xs:justify-start',
    labelId: 'program_start_date',
    visible: true,
    requiredFieldSymbol: true,
    className: 'col-span-2 xs:col-span-1',
    inputProps: {
      className: ' !py-1 xs:!py-3 !text-xs xs:!text-lg -mt-1 xs:mt-0'
    }
  },

  {
    type: 'textfield',
    inputType: 'tel',
    name: 'phone_number',
    id: 'phone_number',
    inputVariant: 'special',
    label: 'Phone',
    labelPlaceholder: 'Phone Number',
    labelClassName: 'flex w-full justify-center xs:justify-start',
    labelId: 'phone_number',
    visible: true,
    requiredFieldSymbol: true,
    className: 'col-span-2 xs:col-span-1',
    inputProps: {
      className: '!py-1 xs:!py-3 !px-2 xs:!px-6 text-xs xs:text-lg -mt-1 xs:mt-0'
    }
  },
  {
    type: 'textfield',
    name: 'email',
    inputVariant: 'special',
    id: 'email',
    label: 'Email',
    labelPlaceholder: 'Email',
    labelClassName: 'flex w-full justify-center xs:justify-start',
    labelId: 'email',
    visible: true,
    className: 'col-span-2 xs:col-span-1',
    inputProps: { readOnly: true, className: '!py-1 xs:!py-3 !px-2 xs:!px-6 text-xs xs:text-lg -mt-1 xs:mt-0' }
  }
]
