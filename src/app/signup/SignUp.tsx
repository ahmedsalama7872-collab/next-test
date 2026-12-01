'use client'


import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Button } from 'src/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from 'src/components/ui/field'
import { Input } from "src/components/ui/input"
export default function SignUp() {
    const form = useForm({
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
            <Button type='submit'>Sign Up</Button>
        </FieldGroup>
    </form>
    </>
  )
}
