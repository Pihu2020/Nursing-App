export const AccessLabel = ({ label }: { label: string }) => {
  return (
    <div
      className='hidden lg:flex ring-1 ring-inset ring-stone rounded-2xl
     px-16 py-5'
    >
      <span className='self-center font-josefin text-xl font-semibold'>{label}</span>
    </div>
  )
}
