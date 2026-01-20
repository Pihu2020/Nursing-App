import { IFormDefinition } from '../shared/RHFFormBuilder/types'
import { SignUpFormPayload } from './signUpFormValidation'

export const signUpFormDefinition: IFormDefinition<keyof SignUpFormPayload> = [
  {
    type: 'textfield',
    name: 'first_name',
    id: 'first_name',
    labelPlaceholder: 'First Name',
    labelId: 'first_name',
    visible: true,
    className: 'col-span-6'
  },
  {
    type: 'textfield',
    name: 'last_name',
    id: 'last_name',
    labelPlaceholder: 'Last Name',
    labelId: 'last_name',
    visible: true,
    className: 'col-span-6'
  },
  {
    type: 'textfield',
    name: 'email',
    id: 'email',
    labelPlaceholder: 'Email',
    labelId: 'email',
    visible: true,
    className: 'col-span-12 lg:col-span-6'
  },
  {
    type: 'textfield',
    inputType: 'tel',
    name: 'phone_number',
    id: 'phone_number',
    labelPlaceholder: 'Phone Number',
    labelId: 'phone_number',
    visible: true,
    className: 'col-span-12 lg:col-span-6'
  },
  {
    type: 'textfield',
    inputType: 'password',
    name: 'password',
    id: 'password',
    labelPlaceholder: 'Password',
    labelId: 'password',
    visible: true,
    className: 'col-span-6'
  },
  {
    type: 'textfield',
    inputType: 'password',
    name: 'confirm_password',
    id: 'confirm_password',
    labelPlaceholder: 'Confirm Password ',
    labelId: 'confirm_password',
    visible: true,
    className: 'col-span-6'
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
    labelPlaceholder: 'Program Start Date',
    labelId: 'program_start_date',
    visible: true,
    className: 'col-span-6'
  },

  {
    type: 'checkbox',
    name: 'termsOfUse',
    id: 'termsOfUse',
    visible: true,
    label: `I accept <a target="_blank" class="text-blue-700" href='/terms-of-use.pdf'>Terms Of Use</a> and <a target="_blank" class="text-blue-700" href='/privacy-policy.pdf'>Privacy Policy</a>`,
    fullWidth: true,
    className: 'col-span-12 flex justify-center mt-8 -mb-2'
  },
  {
    type: 'textfield',
    name: 'token',
    id: 'token',
    labelPlaceholder: 'token',
    labelId: 'token',
    visible: false,
    className: 'col-span-6'
  },
]
