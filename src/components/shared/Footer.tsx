import Link from 'next/link'
import { DashboardContent } from '../dashboard/content/DashboardContent'

export const Footer = ({ isDashboardPage }: { isDashboardPage: boolean }) => {
  return (
    <div>
      {isDashboardPage ? (
        <div className='bg-[#0072CE] text-white'>
          <div className='max-w-[1440px] ml-auto mr-auto lg:px-16 p-6'>
            <DashboardContent position='public_footer' />
          </div>
        </div>
      ) : null}
      <div className='bg-[#002F6C] text-white p-16 lg:px-24'>
        <div className='max-w-[1440px] ml-auto mr-auto'>
          <div className='flex flex-col'>
            <div className='flex flex-col lg:flex-row justify-between'>
              <div className='flex flex-col justify-between sm:flex-row lg:flex-col'>
                <div>
                  <Link href='https://www.ihaonline.org/' target='_blank'>
                    <img className='h-20 w-auto' src='/assets/logowhite.webp' alt='Nursing portal logo' />
                  </Link>
                </div>
                <div className='flex flex-col mt-5'>
                  <span className='text-normal font-josefin font-bold mt-2 text-justify lg:text-left'>
                    100 E. Grand Ave Ste 100
                  </span>
                  <span className='text-normal font-josefin font-bold mt-2 text-justify lg:text-left'>
                    Des Moines, IA 50309
                  </span>
                </div>
              </div>
              <div className='flex flex-col justify-between sm:flex-row lg:flex-col'>
                <div>
                  <Link href='https://www.iherf.org/' target='_blank'>
                    <img className='h-20 w-auto' src='/assets/IHERFlogo.png' alt='Nursing portal logo' />
                  </Link>
                </div>
                <div className='flex flex-col mt-5'>
                  <span className='text-normal font-josefin font-bold mt-2 text-justify lg:text-left'>
                    100 E. Grand Ave Ste 100
                  </span>
                  <span className='text-normal font-josefin font-bold mt-2 text-justify lg:text-left'>
                    Des Moines, IA 50309
                  </span>
                </div>
              </div>
              <hr className='lg:hidden w-[90%] flex self-center my-8 opacity-50' />
              <div className='flex flex-col justify-between sm:flex-row lg:flex-col'>
                <div className='flex flex-col'>
                  <span className='text-lg font-josefin font-bold mt-5 text-justify lg:text-left'>Contact us</span>
                  <span className='text-normal font-josefin font-bold text-justify lg:text-left ml-1'>
                    Email: infoemail@ihaonline.org 
                  </span>
                  <span className='text-normal font-josefin font-bold text-justify lg:text-left ml-1'>
                    Phone: 515-288-1955
                  </span>
                </div>
                <div className='flex flex-row gap-2 mt-5 lg:mt-0'>
                  <Link href='https://www.facebook.com/iowahospital/'>
                    <img alt='Facebook' className='w-10 h-10 rounded-full' src='/assets/facebook_logo.webp' />
                  </Link>
                  <Link href='https://x.com/iowahospital'>
                    <img alt='X' className='w-10 h-10 rounded-full' src='/assets/X_logo.webp' />
                  </Link>
                  <Link href='https://www.linkedin.com/company/iowahospitals'>
                    <img alt='Instagram' className='w-10 h-10 rounded-full' src='/assets/linked-in.png' />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='bg-[#002F6C] p-2 px-16 lg:px-24'>
        <div className='max-w-[1440px] ml-auto mr-auto  flex flex-col md:flex-row lg:flex-row justify-between'>
          <div className='flex flex-col md:flex-row md:w-[70%] md:flex-wrap text-center text-xs lg:text-sm gap-5 md:gap-2 lg:gap-2 lg:flex-row self-center text-white'>
            <span>Copyright &copy; 2024 Iowa Health Education Portal </span>
            <span className='hidden md:block lg:block'>&#124;</span>
            <span> All Rights Reserved </span>
            <span className='hidden md:block lg:block'>&#124; </span>
            <span className='flex flex-col md:flex-row'>
              <span>Web Application by&nbsp;</span>
              <Link href={'https://sevenverbs.com/'} className='text-xs lg:text-sm'>
                Seven Verbs
              </Link>
            </span>
          </div>
          <div className='flex flex-col lg:flex-row self-center mt-5 md:mt-0 xs:gap-2 md:gap-4 lg:mt-0'>
            <Link href={'/terms-of-use.pdf'} target='_blank' className='text-white text-xs lg:text-sm'>
              Terms of Use
            </Link>
            <Link href={'/privacy-policy.pdf'} target='_blank' className='text-white text-xs lg:text-sm'>
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
