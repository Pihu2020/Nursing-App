import { IFormDefinition } from '@/components/shared/RHFFormBuilder/types'
import { MainInformationFormPayload } from './MainInformationFormValidation'

export const mainInformationFormDefinition: IFormDefinition<keyof MainInformationFormPayload> = [
  {
    type: 'textfield',
    name: 'name',
    id: 'name',
    label: 'Institute Name',
    labelId: 'name',
    inputVariant: 'special',
    visible: true,
    requiredFieldSymbol: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-12 text-2xl pl-8 focus:ring-1 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin text-text-secondary !text-sm font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 pt-5'
  },
  {
    type: 'textfield',
    name: 'address',
    id: 'address',
    label: 'Address',
    labelId: 'address',
    inputVariant: 'special',
    visible: true,
    requiredFieldSymbol: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-12 text-2xl pl-8 focus:ring-1 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin text-text-secondary !text-sm font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 pt-5'
  },
  {
    type: 'textfield',
    name: 'state',
    id: 'state',
    label: 'State',
    labelId: 'state',
    inputVariant: 'special',
    visible: true,
    requiredFieldSymbol: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-12 text-2xl pl-8 focus:ring-1 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin text-text-secondary !text-sm font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 pt-5'
  },
  {
    type: 'textfield',
    name: 'city',
    id: 'city',
    label: 'City',
    labelId: 'city',
    inputVariant: 'special',
    visible: true,
    requiredFieldSymbol: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-12 text-2xl pl-8 focus:ring-1 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin text-text-secondary !text-sm font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 pt-5'
  },
  {
    type: 'textfield',
    name: 'program_distinctives',
    id: 'program_distinctives',
    label: 'Program distinctives',
    labelId: 'program_distinctives',
    inputVariant: 'special',
    visible: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-12 text-2xl pl-8 focus:ring-1 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin text-text-secondary !text-sm font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 pt-5'
  },
  {
    type: 'textfield',
    name: 'degree_programs',
    id: 'degree_programs',
    label: 'Degree programs',
    labelId: 'degree_programs',
    inputVariant: 'special',
    visible: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-12 text-2xl pl-8 focus:ring-1 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin text-text-secondary !text-sm font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 pt-5'
  },
  {
    type: 'textfield',
    name: 'NCLEX_pass_rate',
    id: 'NCLEX_pass_rate',
    label: 'Nursing Board Exam Pass Rates',
    labelId: 'NCLEX_pass_rate',
    inputVariant: 'special',
    visible: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-12 text-2xl pl-8 focus:ring-1 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin text-text-secondary !text-sm font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 pt-5'
  },
  {
    type: 'autocomplete',
    autocompleteOptions: [
      { label: 'Fall', value: 'fall' },
      { label: 'Spring', value: 'spring' },
      { label: 'Summer', value: 'summer' }
    ],
    name: 'admission_date',
    id: 'admission_date',
    label: 'Admission date',
    labelId: 'admission_date',
    visible: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-12 text-2xl pl-8 focus:ring-1 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'z-10 absolute font-josefin text-text-secondary !text-sm font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 pt-5',
    inputVariant: 'default'
  },
  {
    type: 'textfield',
    name: 'contact_information',
    id: 'contact_information',
    label: 'Contact information',
    labelId: 'contact_information',
    inputVariant: 'special',
    visible: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-12 text-2xl pl-8 focus:ring-1 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin text-text-secondary !text-sm font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 pt-5'
  },
  {
    type: 'ckeditor',
    disableFocus: true,
    name: 'description',
    id: 'description',
    label: 'Description',
    labelId: 'description',
    visible: true,
    requiredFieldSymbol: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ckeditor-border-none font-josefin ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-14 pb-8 text-sm text-text-secondary px-8 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin !text-stone !text-2xl font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 mt-5',
    maxHeightClassName: {
      renderedMaxHeightClassName: 'h-80 lg:h-[135px]',
      skeletonMaxHeightClassName: 'h-96 lg:h-[223px]'
    }
  },
  {
    type: 'ckeditor',
    disableFocus: true,
    name: 'cost',
    id: 'cost',
    label: 'Financial Information',
    labelId: 'cost',
    visible: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ckeditor-border-none font-josefin ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-14 pb-8 text-sm text-text-secondary px-8 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin !text-stone !text-2xl font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 mt-5',
    maxHeightClassName: {
      renderedMaxHeightClassName: 'h-80 lg:h-[135px]',
      skeletonMaxHeightClassName: 'h-96 lg:h-[223px]'
    }
  },
  {
    type: 'ckeditor',
    disableFocus: true,
    name: 'curriculum_plans',
    id: 'curriculum_plans',
    label: 'Curriculum/Plans of Study',
    labelId: 'curriculum_plans',
    visible: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ckeditor-border-none font-josefin ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-14 pb-8 text-sm text-text-secondary px-8 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin !text-stone !text-2xl font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 mt-5',
    maxHeightClassName: {
      renderedMaxHeightClassName: 'h-80 lg:h-[135px]',
      skeletonMaxHeightClassName: 'h-96 lg:h-[223px]'
    }
  },
  {
    type: 'ckeditor',
    disableFocus: true,
    name: 'admission_requirements',
    id: 'admission_requirements',
    label: 'Admission Requirements (Direct Admit Option)',
    labelId: 'admission_requirements',
    visible: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ckeditor-border-none font-josefin ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-14 pb-8 text-sm text-text-secondary px-8 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin !text-stone !text-2xl font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 mt-5',
    maxHeightClassName: {
      renderedMaxHeightClassName: 'h-80 lg:h-[135px]',
      skeletonMaxHeightClassName: 'h-96 lg:h-[223px]'
    }
  },
  {
    type: 'ckeditor',
    disableFocus: true,
    name: 'extra_curricular_activities',
    id: 'extra_curricular_activities',
    label: 'Extra curricular activities',
    labelId: 'extra_curricular_activities',
    visible: true,
    className: 'col-span-12',
    inputProps: {
      className:
        'ckeditor-border-none font-josefin ring-1 ring-inset ring-black !bg-white ring-opacity-40 !rounded-2xl pt-14 pb-8 text-sm text-text-secondary px-8 focus:ring-black focus:ring-opacity-40 focus:ring-inset'
    },
    labelClassName:
      'absolute font-josefin !text-stone !text-2xl font-semibold pl-3 sm:pl-8 md:pl-8 lg:pl-8 xl:pl-8 mt-5',
    maxHeightClassName: {
      renderedMaxHeightClassName: 'h-80 lg:h-[135px]',
      skeletonMaxHeightClassName: 'h-96 lg:h-[223px]'
    }
  }
]
