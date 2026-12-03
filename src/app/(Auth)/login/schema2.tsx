import z from "zod";

export const schema2 = z.object({
    email:z.string().email('enter a valid email'),
    password:z.string().min(6,'password must be over then 6 letters')
})