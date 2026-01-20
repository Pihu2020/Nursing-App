import { IFormDefinition, FlattenKeys } from 'src/components/shared/RHFFormBuilder/types'
import { CreateUniversityFormPayload } from './validation/createUniversityFormValidationSchema'

export const getUniversityFormDefinition = (): IFormDefinition<FlattenKeys<CreateUniversityFormPayload>> => {
  const baseDefinition: IFormDefinition<FlattenKeys<CreateUniversityFormPayload>> = [
    {
      type: 'textfield',
      name: 'name',
      id: 'name',
      label: 'Name',
      labelPlaceholder: 'University of Iowa',
      labelId: 'name',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'textfield',
      name: 'address',
      id: 'address',
      label: 'Address',
      labelPlaceholder: 'Princeton, NJ 452165, USA',
      labelId: 'address',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'textfield',
      name: 'state',
      id: 'state',
      label: 'State',
      labelPlaceholder: 'NJ',
      labelId: 'state',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'textfield',
      name: 'city',
      id: 'city',
      label: 'City',
      labelPlaceholder: 'Princeton',
      labelId: 'city',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'textfield',
      inputType: 'number',
      name: 'latitude',
      id: 'latitude',
      label: 'Latitude',
      labelPlaceholder: '41.58827859407656',
      labelId: 'latitude',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'textfield',
      inputType: 'number',
      name: 'longitude',
      id: 'longitude',
      label: 'Longitude',
      labelPlaceholder: '-93.63616398910952',
      labelId: 'longitude',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple',
      requiredFieldSymbol: true
    },
    {
      type: 'textfield',
      name: 'program_distinctives',
      id: 'program_distinctives',
      label: 'Program distinctives',
      labelPlaceholder: 'Industry partnerships for real experience',
      labelId: 'program_distinctives',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple'
    },
    {
      type: 'textfield',
      name: 'degree_programs',
      id: 'degree_programs',
      label: 'Degree programs',
      labelPlaceholder: 'Creative arts and media studies...',
      labelId: 'degree_programs',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple'
    },
    {
      type: 'typography',
      name: 'admission_date',
      id: 'admission_date',
      label: 'Admission date',
      labelId: 'admission_date',
      visible: true,
      className: 'col-span-12 sm:col-span-12 block text-sm font-medium leading-6 text-gray-900 ',
      inputVariant: 'simple'
    },
    {
      type: 'checkbox',
      name: 'admission_date_fall',
      id: 'admission_date_fall',
      visible: true,
      label: `Fall`,
      fullWidth: true,
      className: 'col-span-12 sm:col-span-4'
    },
    {
      type: 'checkbox',
      name: 'admission_date_spring',
      id: 'admission_date_spring',
      visible: true,
      label: `Spring`,
      fullWidth: true,
      className: 'col-span-12 sm:col-span-4'
    },
    {
      type: 'checkbox',
      name: 'admission_date_summer',
      id: 'admission_date_summer',
      visible: true,
      label: `Summer`,
      fullWidth: true,
      className: 'col-span-12 sm:col-span-4'
    },
    {
      type: 'textfield',
      name: 'NCLEX_pass_rate',
      id: 'NCLEX_pass_rate',
      label: 'Nursing Board Exam Pass Rates',
      labelPlaceholder: '94.15%',
      labelId: 'NCLEX_pass_rate',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple'
    },
   
    {
      type: 'autocomplete',
      autocompleteOptions: [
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
      ],
      name: 'locations',
      id: 'locations',
      label: 'Region',
      labelId: 'locations',
      visible: true,
      className: 'col-span-12 sm:col-span-6',
      inputVariant: 'simple'
    },
    // {
    //   type: 'autocomplete',
    //   autocompleteOptions: [
    //     {
    //       label: '2 years',
    //       value: '2 years'
    //     },
    //     {
    //       label: '4 years',
    //       value: '4 years'
    //     },
    //     {
    //       label: 'Other',
    //       value: 'other'
    //     }
    //   ],
    //   name: 'institution_type',
    //   id: 'institution_type',
    //   label: 'Term',
    //   labelId: 'institution_type',
    //   visible: true,
    //   className: 'col-span-12 sm:col-span-6',
    //   inputVariant: 'simple'
    // },
    {
      type: 'typography',
      name: 'institution_type',
      id: 'institution_type',
      label: 'Term',
      labelId: 'institution_type',
      visible: true,
      className: 'col-span-12 sm:col-span-12 block text-sm font-medium leading-6 text-gray-900 ',
      inputVariant: 'simple'
    },
    {
      type: 'checkbox',
      name: 'degree_programs_2years',
      id: 'degree_programs_2years',
      visible: true,
      label: `2 years`,
      fullWidth: true,
      className: 'col-span-12 sm:col-span-4'
    },
    {
      type: 'checkbox',
      name: 'degree_programs_4years',
      id: 'degree_programs_4years',
      visible: true,
      label: `4 years`,
      fullWidth: true,
      className: 'col-span-12 sm:col-span-4'
    },
    {
      type: 'checkbox',
      name: 'degree_programs_others',
      id: 'degree_programs_others',
      visible: true,
      label: `Others`,
      fullWidth: true,
      className: 'col-span-12 sm:col-span-4'
    },
    {
      type: 'ckeditor',
      name: 'contact_information',
      id: 'contact_information',
      label: 'Contact information',
      labelPlaceholder: '+1 319-335-3500',
      labelId: 'contact_information',
      visible: true,
      className: 'col-span-12',
      inputVariant: 'simple',
      inputProps: {
        className: 'ck-border-visible font-josefin text-stone sm:text-sm mt-3'
      },
      requiredFieldSymbol: false,
      maxHeightClassName: {
        renderedMaxHeightClassName: 'h-[135px] w-full',
        skeletonMaxHeightClassName: 'h-[173px]'
      }
    },
    {
      type: 'ckeditor',
      name: 'description',
      id: 'description',
      label: 'Description',
      labelId: 'description',
      visible: false,
      className: 'col-span-12',
      inputVariant: 'simple',
      inputProps: {
        className: 'ck-border-visible font-josefin text-stone sm:text-sm mt-3'
      },
      requiredFieldSymbol: false,
      maxHeightClassName: {
        renderedMaxHeightClassName: 'h-[135px] w-full',
        skeletonMaxHeightClassName: 'h-[173px]'
      }
    },
    {
      type: 'ckeditor',
      name: 'cost',
      id: 'cost',
      label: 'Financial Information',
      labelId: 'cost',
      visible: true,
      className: 'col-span-12',
      inputVariant: 'simple',
      inputProps: {
        className: 'ck-border-visible font-josefin text-stone sm:text-sm mt-3'
      },

      maxHeightClassName: {
        renderedMaxHeightClassName: 'h-[135px] w-full',
        skeletonMaxHeightClassName: 'h-[173px]'
      }
    },
    {
      type: 'ckeditor',
      name: 'curriculum_plans',
      id: 'curriculum_plans',
      label: 'Curriculum/Plans of Study',
      labelId: 'curriculum_plans',
      visible: true,
      className: 'col-span-12',
      inputVariant: 'simple',
      inputProps: {
        className: 'ck-border-visible font-josefin text-stone sm:text-sm mt-3'
      },

      maxHeightClassName: {
        renderedMaxHeightClassName: 'h-[135px] w-full',
        skeletonMaxHeightClassName: 'h-[173px]'
      }
    },
    {
      type: 'ckeditor',
      name: 'admission_requirements',
      id: 'admission_requirements',
      label: 'Admission Requirements (Direct Admit Option)',
      labelId: 'admission_requirements',
      visible: true,
      className: 'col-span-12',
      inputVariant: 'simple',
      inputProps: {
        className: 'ck-border-visible font-josefin text-stone sm:text-sm mt-3'
      },

      maxHeightClassName: {
        renderedMaxHeightClassName: 'h-[135px] w-full',
        skeletonMaxHeightClassName: 'h-[173px]'
      }
    },
    {
      type: 'ckeditor',
      name: 'extra_curricular_activities',
      id: 'extra_curricular_activities',
      label: 'Extra curricular activities',
      labelId: 'extra_curricular_activities',
      visible: true,
      className: 'col-span-12',
      inputVariant: 'simple',
      inputProps: {
        className: 'ck-border-visible font-josefin text-stone sm:text-sm mt-3'
      },

      maxHeightClassName: {
        renderedMaxHeightClassName: 'h-[135px] w-full',
        skeletonMaxHeightClassName: 'h-[173px]'
      }
    }
  ]

  return baseDefinition
}
