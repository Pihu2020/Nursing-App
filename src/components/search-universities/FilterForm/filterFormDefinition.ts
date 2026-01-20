import { IFormDefinition } from '@/components/shared/RHFFormBuilder/types'
import { FilterFormPayload } from './filterFormValidation'

export const getFilterFormDefinition = (): IFormDefinition<keyof FilterFormPayload> => [
  {
    name: 'term',
    id: 'term',
    type: 'chipselect',
    visible: true,
    label: 'Program length',
    labelId: 'term_label',
    className: 'col-span-12',

    options: [
      {
        label: '2 years',
        value: '2 years'
      },
      {
        label: '4 years',
        value: '4 years'
      }
    ]
  },
  {
    name: 'location',
    id: 'location',
    type: 'chipselect',
    visible: true,
    label: 'Location',
    labelId: 'location',
    className: 'col-span-12',

    options: [
      {
        label: 'NE',
        value: 'NE'
      },
      {
        label: 'NW',
        value: 'NW'
      },
      {
        label: 'Central',
        value: 'central'
      },
      {
        label: 'SE',
        value: 'SE'
      },
      {
        label: 'SW',
        value: 'SW'
      }
      // {
      //   label: 'Other',
      //   value: 'other'
      // }
    ]
  },
  {
    name: 'admission_date',
    id: 'admission_date',
    type: 'chipselect',
    visible: true,
    label: 'Admission date',
    labelId: 'admission_date',
    className: 'col-span-12',

    options: [
      {
        label: 'Fall',
        value: 'fall'
      },
      {
        label: 'Spring',
        value: 'spring'
      },
      {
        label: 'Summer',
        value: 'summer'
      }
    ]
  }
]
