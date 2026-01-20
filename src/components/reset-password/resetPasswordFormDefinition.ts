import { IFormDefinition } from '../shared/RHFFormBuilder/types'
import { ResetPasswordFormPayload } from './resetPasswordFormValidation'

export const resetPasswordFormDefinition: IFormDefinition<keyof ResetPasswordFormPayload> = [
  {
    type: 'textfield',
    name: 'email',
    id: 'email',
    labelPlaceholder: 'Email',
    labelId: 'email',
    visible: true,
    className: 'col-span-12'
  }
]
