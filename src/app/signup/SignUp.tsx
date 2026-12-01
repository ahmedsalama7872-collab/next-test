'use client'


import React from 'react'
import { Field, FieldGroup, FieldLabel } from 'src/components/ui/field'
import { Input } from "src/components/ui/input"
export default function SignUp() {
  return (
    
    <>
    <form>
        <FieldGroup>
            <Field>
                <FieldLabel htmlFor='name'>
                    Name
                </FieldLabel>
                <Input placeholder='enter your name' id='name'/>
            </Field>
        </FieldGroup>
    </form>
    </>
  )
}
