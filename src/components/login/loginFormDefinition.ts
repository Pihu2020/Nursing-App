import { IFormDefinition } from '../shared/RHFFormBuilder/types'
import { LoginFormPayload } from './loginFormValidation'

export const loginFormDefinition: IFormDefinition<keyof LoginFormPayload> = [
  {
    type: 'textfield',
    name: 'email',
    id: 'email',
    labelPlaceholder: 'Email',
    labelId: 'email',
    visible: true,
    className: 'col-span-12'
  },
  {
    type: 'textfield',
    inputType: 'password',
    name: 'password',
    id: 'password',
    labelPlaceholder: 'Password',
    labelId: 'password',
    visible: true,
    className: 'col-span-12'
  }
]
