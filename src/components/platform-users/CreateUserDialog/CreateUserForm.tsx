import { RootState, useAppDispatch } from '@/store'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { RHFFormBuilder } from '../../shared/RHFFormBuilder/RHFFormBuilder'
import { getUserFormDefinition } from './createUserFormDefinition'
import { CreateUserFormPayload, getUsersCreateFormValidationSchema } from './validation/createUserFormValidationSchema'
import { createUser } from '@/store/platform-users/middleware/createUser'
import { useSelector } from 'react-redux'
import { useAgGrid } from '@/providers/ag-grid'
import { updateUser } from '@/store/platform-users/middleware/updateUser'
import { getUsersUpdateFormValidationSchema, UpdateUserFormPayload } from './validation/updateUserFormValidationSchema'
import { getUpdateUserFormDefinition } from './updateUserFormDefinition'

export const CreateUserForm = () => {
  const dispatch = useAppDispatch()
  const isLoading = useSelector((state: RootState) => state.platformUsers.isLoadingCreateUser)

  const isDialogOpen = useSelector((state: RootState) => state.platformUsers.openCreateUserDialog)

  const dialogType = useSelector((state: RootState) => state.platformUsers.dialogType)
  const selectedUser = useSelector((state: RootState) => state.platformUsers.selectedUser)
  const { gridApiRef } = useAgGrid()
 const defaultValues= {
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    role: '',
    password: '',
    confirm_password: ''
  }
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<CreateUserFormPayload>({
    defaultValues:
      dialogType === 'update'
        ? {
            ...defaultValues,
            ...selectedUser!
          }
        : defaultValues,

    resolver: zodResolver(dialogType === 'update'?getUsersUpdateFormValidationSchema():getUsersCreateFormValidationSchema())
  })

  const handleConfirm = useCallback(
    async (data: any) => {
      if( dialogType === 'update'){
        const payload = data as UpdateUserFormPayload
        await dispatch(updateUser(payload))
      }else {
        const payload = data as CreateUserFormPayload
        await dispatch(createUser(payload))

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
    <div className='pb-8 pt-6 px-14 max-w-[406px] sm:max-w-[546px]'>
      <RHFFormBuilder
        handleSubmit={handleSubmit(handleConfirm)}
        formControls={dialogType === 'update'?getUpdateUserFormDefinition():getUserFormDefinition()}
        control={control}
        errors={errors}
        hasRequiredFieldsLegend
        isLoading={isLoading}
      />
    </div>
  )
}
