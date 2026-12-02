export const handleLogin = async(data:any)=>{
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin`,{
       headers:{ 'Content-Type': 'application/json'},
       method:'POST',
       body:JSON.stringify(data)
    })
    return response.ok
}