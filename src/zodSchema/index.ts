import zod from 'zod'

export const SignupSchema = zod.object({
    firstName : zod.string({required_error : 'firstName is required',invalid_type_error : 'Name must be a String'}),
    lastName : zod.string({required_error : 'lastName is required',invalid_type_error : 'Name must be a String'}),
    username : zod.string().email({message : 'Enter a valid Email'}),
    password : zod.string().min(8,{message : 'Enter minimum 8 digits of password'})
})




export const SigninSchema = zod.object({
    username : zod.string().email({message : 'Enter a valid Email'}),
    password : zod.string().min(8,{message : 'Enter minimum 8 digits of password'})
})


export const newCourseSchema = zod.object({
    title : zod.string({required_error : 'Title is required',invalid_type_error : 'Title must be a String'}),
    description : zod.string({required_error : 'description is required',invalid_type_error : 'Description must be a String'}),
    price : zod.number({required_error : 'Price is required',invalid_type_error : 'Price must be a Number'})
})

