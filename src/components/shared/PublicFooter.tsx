export const PublicFooter = () => {
  return (
    <>
      <div className='bg-primary-rose text-white'>
        <div className='max-w-[1440px] ml-auto mr-auto px-10 lg:px-16 py-10 lg:py-24'>
          <div className='flex flex-col lg:grid lg:grid-cols-12'>
            <div className='flex flex-col col-span-5'>
              <div className='w-[80%]'>
                <span className='flex flex-wrap text-2xl lg:text-4xl font-bold font-josefin leading-normal'>
                Iowa Health Education Portal
                </span>
              </div>
              <span className='text-base font-josefin font-extralight mt-2 text-justify lg:text-left'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation nisi ut aliquip ex ea commodo
                consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim
                id est laborum.
              </span>
            </div>
            <hr className='lg:hidden w-[90%] flex self-center my-8 opacity-50' />
            <div className='col-span-4 col-start-8 col-end-12 flex flex-col lg:flex-row justify-between xl:self-end mb-auto'>
              <div>
                <ul className='flex flex-col lg:block'>
                  <li className='self-center my-2'>
                    <a href={'/'}>
                      <span className='text-white font-josefin text-sm font-normal'>{'Home'}</span>
                    </a>
                  </li>
                </ul>
              </div>
              <hr className='lg:hidden w-[90%] flex self-center my-8 opacity-50' />
              <div>
                <ul className='flex flex-col lg:block'>
                  {/* {getFooterSecondaryNavigation().map(item => (
                  <li key={item.title} className='self-center my-2'>
                    <a href={item.href}>
                      <span className='text-white font-josefin text-sm font-normal'>{item.title}</span>
                    </a>
                  </li>
                ))} */}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
