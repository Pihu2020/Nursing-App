import { classNames } from '@/utils/classNames'
import { SelectOptions } from '@/utils/types'
import { Control, Controller, FieldErrors, FieldValues } from 'react-hook-form'

interface IRHFChipSelectProps<T extends FieldValues> {
  id: string
  name: string
  label: React.ReactNode
  errors: FieldErrors<FieldValues>
  control: Control<T>
  options: SelectOptions
  labelId: string
  translateOptions?: boolean
  onCustomChange?: (data: { fieldName: string; value: string | string[] }) => void
}

export const RHFChipSelect = <T extends FieldValues>({
  id,
  name,
  label,
  errors,
  control,
  options,
  labelId,
  onCustomChange
}: IRHFChipSelectProps<T>) => {
  return (
    <div>
      <Controller
        name={name}
        control={control as Control<FieldValues>}
        rules={{ required: true }}
        render={({ field: { value, onChange } }) => {
          return (
            <>
              <span id={labelId ?? 'label_id'} className='block text-sm font-medium leading-6 text-gray-900'>
                {label}
              </span>
              <div className='flex flex-row flex-wrap gap-2 mt-2'>
                {options?.map(item => (
                  <div
                    key={item?.value}
                    onClick={() =>
                      onCustomChange
                        ? item?.value != value?.value
                          ? onCustomChange({ fieldName: name, value: item?.value })
                          : onCustomChange({ fieldName: name, value: '' })
                        : item?.value != value?.value
                        ? onChange(item)
                        : onChange(undefined)
                    }
                    className={`${
                      value?.value === item?.value
                        ? 'bg-primary-rose text-white'
                        : 'ring-1 ring-inset ring-text-secondary text-text-secondary'
                    } px-6 py-1.5 rounded-full font-josefin text-sm font-normal text-center cursor-pointer`}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </>
          )
        }}
      />
    </div>
  )
}
