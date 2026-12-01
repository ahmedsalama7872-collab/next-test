'use client'


import React from 'react'
import { Field, FieldGroup, FieldLabel } from 'src/components/ui/field'
import { Input } from "@/components/ui/input"
export default function SignUp() {
  return (
    
    <>
    <form>
        <FieldGroup>
            <Field>
                <FieldLabel>
                    Name
                </FieldLabel>
                <Input plac/>
            </Field>
        </FieldGroup>
    </form>
    </>
  )
}
