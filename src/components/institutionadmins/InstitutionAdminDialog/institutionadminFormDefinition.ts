import { IFormDefinition, FlattenKeys } from 'src/components/shared/RHFFormBuilder/types'
import { InstitutionAdminFormPayload } from './validation/InstitutionAdminFormPayload'
import { AutocompleteOption } from '@/components/shared/RHFFormBuilder/RHFAutoComplete'

export const getInstitutionadminFormDefinition = ({
  usersOptions,
  universitiesOptions
}: {
  usersOptions: AutocompleteOption[]
  universitiesOptions: AutocompleteOption[]
}): IFormDefinition<FlattenKeys<InstitutionAdminFormPayload>> => [
  {
    type: 'autocomplete',
    autocompleteOptions: usersOptions,
    labelPlaceholder: 'Select user',
    requiredFieldSymbol: true,
    name: 'username',
    id: 'username',
    label: 'User',
    labelId: 'User',
    visible: true,
    className: 'col-span-12',
    inputVariant: 'simple'
  },
  {
    type: 'autocomplete',
    autocompleteOptions: universitiesOptions,
    labelPlaceholder: 'Select institution',
    requiredFieldSymbol: true,
    name: 'university_id',
    id: 'university_id',
    label: 'University',
    labelId: 'University',
    visible: true,
    className: 'col-span-12',
    inputVariant: 'simple'
  }
]
