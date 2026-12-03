'use client'


import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Button } from 'src/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from 'src/components/ui/field'
import { Input } from "src/components/ui/input"
import {schema} from 'src/app/(Auth)/signup/schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from 'cn'
import { handleSignUp } from './signup.api'
import { toast } from 'src/components/ui/toast'
import { Spinner } from 'src/components/ui/spinner'
import { useRouter } from 'next/navigation'

export default function SignUp() {
    const [loading,setLoading] = useState(false)
  const {handleSubmit,control}= useForm(
    {
        resolver:zodResolver(schema),
        defaultValues:{
            name:'',
            email:'',
            password:'',
            rePassword:'',
            phone:''
        }
    }
  )
const router = useRouter()
async function handleRegister(data:any){
    setLoading(true);
   const resData = await handleSignUp(data);
   console.log(resData);
   
    if (resData.message=='success'){
        toast.add({
            type: "success",
            description: "Event has been created.",
          })
        setLoading(false);
          setTimeout(() => {
                    router.push('/')

          }, 1000);
    }
    else{
         toast.add({
            type: "error",
            description: resData.message,
          })
        setLoading(false);

    }
}
    
  return (
    
    <>
        <form onSubmit={handleSubmit((data)=>{handleRegister(data)})}>
            <h2 className='mb-8 font-bold text-3xl'>Sign Up</h2>
            <FieldGroup>
                <Controller control={control} name='name' render={({field,fieldState})=>
                (
                    <Field>
                        <FieldLabel htmlFor='name'>Name</FieldLabel>
                        <Input id='name' placeholder='Enter Your Name' {...field}/>
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </Field>
                )
                }/>
                <Controller control={control} name='email' render={({field,fieldState})=>
                (
                    <Field>
                        <FieldLabel htmlFor='email'>email</FieldLabel>
                        <Input id='email' placeholder='Enter Your Email' {...field}/>
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </Field>
                )
                }/>
                <Controller control={control} name='password' render={({field,fieldState})=>
                (
                    <Field>
                        <FieldLabel htmlFor='password'>password</FieldLabel>
                        <Input type='password' id='password' placeholder='Enter a Password' {...field}/>
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </Field>
                )
                }/>
                <Controller control={control} name='rePassword' render={({field,fieldState})=>
                (
                    <Field>
                        <FieldLabel htmlFor='rePassword'>rePassword</FieldLabel>
                        <Input type='password' id='rePassword' placeholder='Enter Password Again' {...field}/>
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </Field>
                )
                }/>
                <Controller control={control} name='phone' render={({field,fieldState})=>
                (
                    <Field>
                        <FieldLabel htmlFor='phone'>phone</FieldLabel>
                        <Input id='phone' placeholder='Enter Your phone' {...field}/>
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </Field>
                )
                }/>
            </FieldGroup>
                {loading? <Button className={cn('mt-4 w-full')} type='button'> <Spinner/> Loading.........</Button>:<Button className={cn('mt-4 w-full')} type='submit'>Sign Up</Button>}
        </form>
    </>
  )
}















// <form onSubmit={form.handleSubmit((data)=>console.log(data))}>
//         <FieldGroup>
//             <Controller control={form.control} name='name' render={({field,fieldState})=>(
//             <Field>
//                 <FieldLabel htmlFor='name'>
//                     Name
//                 </FieldLabel>
//                 <Input placeholder='enter your name' id='name' {...field}/>
//                 <FieldError>{fieldState.error?.message}</FieldError>
//             </Field>
//             )}/>
//             <Controller control={form.control} name='email' render={({field,fieldState})=>(
//             <Field>
//                 <FieldLabel htmlFor='email'>
//                     email
//                 </FieldLabel>
//                 <Input placeholder='enter your email' id='email' {...field}/>
//                 <FieldError>{fieldState.error?.message}</FieldError>
//             </Field>
//             )}/>
//             <Button type='submit'>Sign Up</Button>
//         </FieldGroup>
//     </form>