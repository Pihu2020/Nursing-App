import { IFormDefinition, FlattenKeys } from 'src/components/shared/RHFFormBuilder/types'
import { CreateUserFormPayload } from './validation/createUserFormValidationSchema'

export const getUserFormDefinition = (): IFormDefinition<FlattenKeys<CreateUserFormPayload>> => {
  const baseDefinition: IFormDefinition<FlattenKeys<CreateUserFormPayload>> = [
    {
      type: 'textfield',
      name: 'first_name',
      id: 'first_name',
      label: 'First Name',
      labelPlaceholder: 'First Name',

      labelId: 'first_name',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'textfield',
      name: 'last_name',
      id: 'last_name',
      label: 'Last Name',
      labelPlaceholder: 'Last Name',

      labelId: 'last_name',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },

    {
      type: 'textfield',
      inputType: 'tel',
      name: 'phone_number',
      id: 'phone_number',
      label: 'Phone',
      labelPlaceholder: 'Phone Number',

      labelId: 'phone_number',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'textfield',
      name: 'email',
      id: 'email',
      label: 'Email',
      labelPlaceholder: 'Email',

      labelId: 'email',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },

    {
      type: 'textfield',
      inputType: 'password',
      name: 'password',
      id: 'password',
      labelPlaceholder: 'Password',
      label: 'Password',
      labelId: 'password',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'textfield',
      inputType: 'password',
      name: 'confirm_password',
      id: 'confirm_password',
      labelPlaceholder: 'Confirm Password',
      label: 'Confirm Password',
      labelId: 'confirm_password',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'autocomplete',
      name: 'role',
      id: 'role',
      label: 'Role',
      autocompleteOptions: [
        { label: 'User', value: 'public_user' },
        { label: 'Institution Admin', value: 'admin' },
        { label: 'Recruiter', value: 'recruiter' },
        { label: 'Web Admin', value: 'webadmin' },
        // { label: 'Public Admin', value: 'webadmin' }
      ],
      labelPlaceholder: 'Role',

      labelId: 'role',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    }
  ]

  return baseDefinition
}
