import { RHFFormBuilder } from '@/components/shared/RHFFormBuilder/RHFFormBuilder'
import { getInstitutionadminFormDefinition } from './institutionadminFormDefinition'
import { useForm } from 'react-hook-form'
import { InstitutionAdminFormPayload } from './validation/InstitutionAdminFormPayload'
import { institutionadminsCreateFormValidationSchema } from './validation/createInstitutionAdminFormValidationSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { RootState, useAppDispatch } from '@/store'
import { useCallback, useEffect } from 'react'
import { RequiredNonNullable } from '@/utils/validationUtils'
import { createInstitutionAdmin } from '@/store/institutionadmins/middleware/createInstitutionAdmin'
import { useAgGrid } from '@/providers/ag-grid'
import { useSelector } from 'react-redux'

export const InstitutionAdminForm = () => {
  const dispatch = useAppDispatch()

  const { gridApiRef } = useAgGrid()

  const isDialogOpen = useSelector((state: RootState) => state.institutionadmins.openAddInstitutionAdminDialog)
  const usersOptions = useSelector((state: RootState) =>
    state.institutionadmins.allUsers.map(el => ({ label: `${el.first_name} ${el.last_name}`, value: el.email }))
  )
  const universitiesOptions = useSelector((state: RootState) =>
    state.institutionadmins.allUniversities.map(el => ({ label: el.name, value: el.id }))
  )

  const handleConfirm = useCallback(
    async (data: InstitutionAdminFormPayload) => {
      const payload = data as RequiredNonNullable<InstitutionAdminFormPayload>

      await dispatch(createInstitutionAdmin(payload))

      gridApiRef.one?.purgeInfiniteCache()
    },
    [dispatch, gridApiRef]
  )

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<InstitutionAdminFormPayload>({
    defaultValues: {},
    resolver: zodResolver(institutionadminsCreateFormValidationSchema)
  })

  useEffect(() => {
    if (isDialogOpen) {
      reset()
    }
  }, [isDialogOpen, reset])

  return (
    <div className='pb-8 pt-6 px-14 max-w-[406px]'>
      <RHFFormBuilder
        handleSubmit={handleSubmit(handleConfirm)}
        formControls={getInstitutionadminFormDefinition({ usersOptions, universitiesOptions })}
        control={control}
        errors={errors}
        hasRequiredFieldsLegend
      />
    </div>
  )
}
