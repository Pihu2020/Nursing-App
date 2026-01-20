import { RootState, useAppDispatch } from '@/store'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { RHFFormBuilder } from '../../shared/RHFFormBuilder/RHFFormBuilder'
import { getUniversityFormDefinition } from './createUniversityFormDefinition'
import {
  CreateUniversityFormPayload,
  getUniversitiesCreateFormValidationSchema
} from './validation/createUniversityFormValidationSchema'
import { createUniversity } from '@/store/universities/middleware/createUniversity'
import { useSelector } from 'react-redux'
import { useAgGrid } from '@/providers/ag-grid'
import { updateUniversity } from '@/store/universities/middleware/updateUniversity'

export const CreateUniversityForm = () => {
  const dispatch = useAppDispatch()
  const dialogType = useSelector((state: RootState) => state.universities.dialogType)
  const isLoading = useSelector((state: RootState) => state.universities.isLoadingCreateUpdateUniversity)
  const isDialogOpen = useSelector((state: RootState) => state.universities.openCreateUpdateUniversityDialog)
  const selectedUniversity = useSelector((state: RootState) => state.universities.selectedUniversity)
  const { gridApiRef } = useAgGrid()

  const defaultValues = {
    name: '',
    address: '',
    state: '',
    city: '',
    description: '',
    program_distinctives: '',
    degree_programs: '',
    admission_date: '',
    NCLEX_pass_rate: '',
    contact_information: '',
    locations:'',
    institution_type:'',
    cost: '',
    curriculum_plans: '',
    admission_requirements: '',
    extra_curricular_activities: '',
    admission_date_spring:0,
    admission_date_fall:0,
    admission_date_summer:0,
    degree_programs_2years: 0,
    degree_programs_4years: 0,
    degree_programs_others: 0
  }

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm<CreateUniversityFormPayload>({
    defaultValues:
      dialogType === 'update'
        ? {
            ...defaultValues,
            ...selectedUniversity!,
            admission_date:
              selectedUniversity?.admission_date_summer === 1
                ? 'summer'
                : selectedUniversity?.admission_date_spring === 1
                ? 'spring'
                : selectedUniversity?.admission_date_fall
                ? 'fall'
                : null
          }
        : defaultValues,

    resolver: zodResolver(getUniversitiesCreateFormValidationSchema())
  })
  const handleConfirm = useCallback(
    async (data: CreateUniversityFormPayload) => {
      const payload = data as CreateUniversityFormPayload
      if (dialogType === 'create') {
        await dispatch(createUniversity(payload))
      } else {
        await dispatch(updateUniversity(payload))
      }

      gridApiRef.one?.purgeInfiniteCache()
    },
    [dispatch]
  )

  useEffect(() => {
    if (isDialogOpen) {
      reset()
    }
  }, [isDialogOpen, reset])

  return (
    <div className='pb-8 pt-6 px-14 max-w-[406px] sm:min-w-[600px]'>
      <RHFFormBuilder
        handleSubmit={handleSubmit(handleConfirm)}
        formControls={getUniversityFormDefinition()}
        control={control}
        errors={errors}
        hasRequiredFieldsLegend
        isLoading={isLoading}
      />
    </div>
  )
}
