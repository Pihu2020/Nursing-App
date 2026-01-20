import { IFormDefinition, FlattenKeys } from 'src/components/shared/RHFFormBuilder/types'
import { DashboardTextFormPayload } from './validation/dashboardTextFormValidationSchema'

export const dashboardTextFormDefinition: IFormDefinition<FlattenKeys<DashboardTextFormPayload>> = [
  {
    type: 'ckeditor',
    name: 'description',
    id: 'description',
    visible: true,
    className: 'col-span-12',
    inputVariant: 'simple',
    inputProps: {
      className: 'ck-border-visible font-josefin text-stone sm:text-sm mt-3'
    },
    maxHeightClassName: {
      renderedMaxHeightClassName: 'h-[135px]',
      skeletonMaxHeightClassName: 'h-[173px]'
    }
  }
]
