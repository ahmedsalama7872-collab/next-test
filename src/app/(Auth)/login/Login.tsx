'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {schema2} from './schema2'
import { Field, FieldError, FieldGroup, FieldLabel } from 'src/components/ui/field'
import { Input } from 'src/components/ui/input'
import { Button } from 'src/components/ui/button'
import { cn } from 'cn'
import { handleLogin } from './login.api'
import { toast } from 'src/components/ui/toast'
import { useRouter } from 'next/navigation'
export default function Login() {
    const [loading,setLoading] = useState(false)
  const router = useRouter();
  const {handleSubmit,control} = useForm(
    {
        defaultValues:{
            email:'',
            password:''
        },
        resolver:zodResolver(schema2)
    }
  )
  
  async function handleLog(data:any) {
    setLoading(true)
    const res = await handleLogin(data);
    console.log(res);
    if(res.message == 'success'){
        toast.add({
            type:'success',
            description:'You Logged In Successfully'
        })
        setTimeout(() => {
                    router.push('/')

        }, 1000);
        setLoading(false);

    }
    else{
        toast.add({
            type:'error',
            description:res.message
        })
    setLoading(false);

    }
  }
    return (
    <form onSubmit={handleSubmit((data)=>{handleLog(data)})}>
        <h2 className='text-3xl font-bold mb-8'>Log In</h2>
        <FieldGroup>

        <Controller name='email' control={control} render={({field,fieldState})=>(
            <Field>
                <FieldLabel htmlFor='email'>Email</FieldLabel>
                <Input id='email' {...field} placeholder='enter your email'/>
                <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
        )}/>


        <Controller name='password' control={control} render={({field,fieldState})=>(
            <Field>
                <FieldLabel htmlFor='password'>password</FieldLabel>
                <Input id='password' {...field}  type='password' placeholder='enter your password'/>
                <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
        )}/>
        </FieldGroup>
        {loading? <Button type='button' className={cn('w-full mt-6')}>Loading........</Button>:<Button type='submit' className={cn('w-full mt-6')}>Log In</Button>}
    </form>
  )
}
