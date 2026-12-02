'use client'


import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Button } from 'src/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from 'src/components/ui/field'
import { Input } from "src/components/ui/input"
import {schema} from 'src/app/signup/schema'
import { zodResolver } from '@hookform/resolvers/zod'
export default function SignUp() {
    
  
    
    
    const form = useForm({
        resolver: zodResolver(schema),
        defaultValues:{name:''}
    })
  return (
    
    <>
    <form onSubmit={form.handleSubmit((data)=>console.log(data))}>
        <FieldGroup>
            <Controller control={form.control} name='name' render={({field,fieldState})=>(
            <Field>
                <FieldLabel htmlFor='name'>
                    Name
                </FieldLabel>
                <Input placeholder='enter your name' id='name' {...field}/>
                <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
            )}/>
            <Controller control={form.control} email='email' render={({field,fieldState})=>(
            <Field>
                <FieldLabel htmlFor='email'>
                    email
                </FieldLabel>
                <Input placeholder='enter your email' id='email' {...field}/>
                <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
            )}/>
            <Button type='submit'>Sign Up</Button>
        </FieldGroup>
    </form>
    </>
  )
}















const form2 = useForm({
    resolver:zodResolver(schema),
    defaultValues:{name:'',
        email:'',

    }
})