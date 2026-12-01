import React from 'react'
import SignUp from './SignUp'
import Image from 'next/image'
import img5 from 'src/assets/images (1).jpg'
export default function page() {
  return (
    <div className='grid-cols-12'>
        <div className='col-span-10'>
        <Image src={img5} alt='signup'/>
        </div>
        <div className='col-span-2'>
            <SignUp/>
        </div>
    </div>
  )
}
