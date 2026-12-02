  import z from 'zod'
  
  



export const schema = z.object({
  name:z.string().min(2,'الاسم اقل من حرفين'),
  email:z.string().email('الايميل غير صحيح'),
  password:z.string().min(8,'الباسوورد اقل من 8 حروف'),
  rePassword:z.string().min(8,'الباسوورد اقل من 8 حروف'),
  phone:z.string().length(11,'يجب ان يكون رقم الهاتف على النظام 01234567890')
})