'use server'
import { cookies } from "next/headers";

export const handleLogin = async(data:any)=>{
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin`,{
       headers:{ 'Content-Type': 'application/json'},
       method:'POST',
       body:JSON.stringify(data)
    })
    const responseData = await response.json();
    const cookiesData = await cookies();
    if(responseData.message=='success'){
        cookiesData.set('userToken' , responseData.token)

    }
    return responseData
}