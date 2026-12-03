export const handleSignUp=async(data:any)=>{
const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signup`,
    {method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(data)
})
const res = await response.json();
return res;
}
