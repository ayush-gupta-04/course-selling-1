//Important to take care in typeScript.
//1. Request, Response, NextFuntion.
//2. RequestHandler.
//3. No need to give types in callback function parameter.
//4. No need to specify the type of variable which gets its value from a funciton.
//   Specify only when it is of type (unknown)....to ANY
//5. //@ts-ignore
//6. Declaration of userDefined values requires type validation.


import  {Router,Request,Response}  from "express";
export const router = Router();
import {SignupSchema} from "../zodSchema/index"
import {SigninSchema} from "../zodSchema/index"
import { Admin } from "../db";
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from "../config";
import { adminMiddleware } from "../middleware/admin";
import { Course } from "../db";
import { newCourseSchema } from "../zodSchema/index";


//no need to give request, response type.
router.post('/signup', async (req : Request,res : Response) => {
    const body = req.body;
    const format = SignupSchema.safeParse(body);
    if(format.success){
        try {
            const alreadyExist = await Admin.findOne({
                username : body.username
            })
            if(typeof alreadyExist == null){
                try {
                    const {_id} = await Admin.create(body)
                    const PromisifiedToken = new Promise((resolve,reject) => {
                        jwt.sign({adminId : _id},JWT_SECRET,{},(err,token) => {
                            if(err){
                                reject(err);
                            }else{
                                resolve(token)
                            }
                        })
                    })
                    PromisifiedToken.then((token) => {

                        //token can be anything... thats'y
                        if(typeof token == 'string'){
                            res.send({
                                message : 'Admin Created Successfully',
                                token : token
                            })
                        }else{
                            return res.send({
                                message : 'something went Wrong !! try again'
                            })
                        }
                    }).catch(() => {
                        return res.send({
                            message : 'something went Wrong !! try again'
                        })
                    })

                } catch (error) {
                    return res.send({
                        message : 'something went Wrong !! try again'
                    })
                }
            }else{
                return res.send({
                    message : 'Already registered with this email'
                })
            }
        } catch (error) {
            return res.send({
                message : 'something went Wrong !! try again'
            })
        }

    }else{
        return res.send({
            message : format.error.errors.map((err) => {
                return(
                    err.message
                )
            })
        })
    }
})





router.post('/signin',async(req,res) => {
    const body = req.body;
    const format = SigninSchema.safeParse(body);
    if(format.success){
        try {
            const exist = await Admin.findOne({
                username : body.username
            })
            if(exist != null){
                //checking if password matches
                if(exist.password != body.password){
                    return res.send({
                        message : 'Password incorrect'
                    })
                }
                const PromisifiedToken = new Promise((reslove,reject) => {
                    jwt.sign({adminId : exist._id},JWT_SECRET,{},(err,token) => {
                        if(err){
                            reject(err);
                        }else{
                            reslove(token);
                        }
                    })
                })

                PromisifiedToken.then((token) => {
                    if(typeof token == 'string'){
                        res.send({
                            token : token
                        })
                    }else{
                        return res.send({
                            message : 'something went Wrong !! try again'
                        })
                    }
                }).catch(() => {
                    res.send({
                        message : 'something went Wrong !! try again'
                    })
                })
            }else{
                return(
                    res.send({
                        message : 'Incorrect Credentials'
                    })
                )
            }
        } catch (error) {
            res.send({
                message : 'something went Wrong !! try again'
            })
        }
    }else{
        return (
            res.send({
                message : format.error.errors.map((err) => {
                    return err.message;
                })
            })
        )
    }
})




router.post('/courses',adminMiddleware , async (req : Request,res : Response) => {
    const body = req.body;
    const format = newCourseSchema.safeParse(body);
    if(format.success){
        try {
            const courseData = await Course.create(body);
            res.send({
                message : 'Course created successfully',
                courseId : courseData._id
            })
        } catch (error) {
            res.send({
                message : 'something went Wrong !! try again'
            })
        }
    }else{
        return (
            res.send({
                message : format.error.errors.map((err) => {
                    return err.message;
                })
            })
        )
    }
})



router.get('/courses',adminMiddleware,async (req : Request, res : Response ) => {
    try {
        const courses = await Course.find();
        res.send({
            courses : courses
        })
    } catch (error) {
        res.send({
            message : 'something went Wrong !! try again'
        })
    }
})
