import React from 'react'
import SignUp from './SignUp'
import Image from 'next/image'
import img5 from 'src/assets/2e5810ff3e-e750761ebcd4ae5907db.png'
export default function page() {
  return (
    <div className='grid grid-cols-12 w-[80%] mx-auto pt-30 items-center'>
        <div className='col-span-5 '>
        <Image src={img5} alt='signup' className='shadow-2xl border rounded-2xl h-85 object-cover'/>
        </div>
        <div></div>
        <div className='col-span-5 shadow-2xl rounded-2xl p-10'>
            <SignUp/>
        </div>
    </div>
  )
}
