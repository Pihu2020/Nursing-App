import { IFormDefinition } from '@/components/shared/RHFFormBuilder/types'
import { NewsAddFormPayload } from './NewsAddFormValidation'

export const newsAddFormDefinition: IFormDefinition<keyof NewsAddFormPayload> = [
  {
    type: 'ckeditor',
    name: 'content',
    id: 'content',
    labelId: 'content',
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
