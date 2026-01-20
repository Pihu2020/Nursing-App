import { useAppDispatch } from '@/store'
import { addNews } from '@/store/news/middleware/addNews'
import { fetchNews } from '@/store/news/middleware/fetchNews'
import { useForm } from 'react-hook-form'
import { NewsAddFormPayload, NewsAddFormValidationSchema } from './NewsAddFormValidation'
import { zodResolver } from '@hookform/resolvers/zod'
import { RHFFormBuilder } from '@/components/shared/RHFFormBuilder/RHFFormBuilder'
import { newsAddFormDefinition } from './NewsAddFormDefinition'

export const NewsAddForm = () => {
  const dispatch = useAppDispatch()

  const {
    formState: { errors },
    control,
    handleSubmit
  } = useForm<NewsAddFormPayload>({
    defaultValues: {
      content: ''
    },
    resolver: zodResolver(NewsAddFormValidationSchema)
  })

  const onSubmit = async (data: NewsAddFormPayload) => {
    await dispatch(addNews({ text: data.content }))
    dispatch(fetchNews())
  }

  return (
    <div className='pb-8 pt-6 px-6 sm:px-14 min-w-[320px] xs:min-w-[420px] sm:min-w-[546px]'>
      <RHFFormBuilder
        handleSubmit={handleSubmit(onSubmit)}
        formControls={newsAddFormDefinition}
        control={control}
        errors={errors}
      />
    </div>
  )
}
