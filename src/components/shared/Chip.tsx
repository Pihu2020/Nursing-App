interface IChipProps {
  value: boolean | null | undefined
}

export const Chip: React.FC<IChipProps> = ({ value }) => {
  if (value) {
    return <div className='inline-flex items-center rounded-md bg-green-50 '>Active</div>
  }

  return <div className='inline-flex items-center rounded-md bg-gray-50 '>Disabled</div>
}
