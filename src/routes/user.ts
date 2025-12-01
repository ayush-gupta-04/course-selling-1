import jwt from "jsonwebtoken"
import { Router,Request,Response } from "express";
import { SigninSchema, SignupSchema } from "../zodSchema";
import { Course, User } from "../db";
import { JWT_SECRET } from "../config";
import { userMiddleware } from "../middleware/user";
import bcrypt from 'bcrypt';
export const router = Router();



router.post('/signup',async (req : Request, res : Response) => {
    const body = req.body;
    const format = SignupSchema.safeParse(body);
    if(format.success){
        try {
            const alreadyExist = await User.findOne({
                username : body.username
            })
            if(alreadyExist == null){
                try {
                    //hashing-start
                    const salt = await bcrypt.genSalt(11);
                    const hashedPass = await bcrypt.hash(body.password,salt);
                    //hashing-end
                    const {_id} = await User.create({
                        firstName : body.firstName,
                        lastName : body.lastName,
                        username : body.username,
                        password : hashedPass
                    })
                    const PromisifiedToken = new Promise((resolve,reject) => {
                        jwt.sign({userId : _id},JWT_SECRET,{},(err,token) => {
                            if(err){
                                reject(err);
                            }else{
                                resolve(token)
                            }
                        })
                    })
                    PromisifiedToken.then((token) => {
                        res.send({
                            message : 'User Created Successfully',
                            token : token
                        })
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
        return (
            res.send({
                message : format.error.errors.map((err) => {
                    return err.message;
                })
            })
        )
    }
})





router.post('/signin',async(req : Request,res : Response) => {
    const body = req.body;
    const format = SigninSchema.safeParse(body);
    if(format.success){
        try {
            const exist = await User.findOne({
                username : body.username
            })
            if(exist != null){
                //checking if password matches
                const givenPassword = body.password;
                const result = await bcrypt.compare(givenPassword,exist.password);
                if(!result){
                    return res.send({
                        message : 'Password incorrect'
                    })
                }
                const PromisifiedToken = new Promise((reslove,reject) => {
                    jwt.sign({userId : exist._id},JWT_SECRET,{},(err,token) => {
                        if(err){
                            reject(err);
                        }else{
                            reslove(token);
                        }
                    })
                })

                PromisifiedToken.then((token) => {
                    return res.send({
                        token : token
                    })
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





router.get('/courses',userMiddleware,async (req : Request, res : Response ) => {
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




router.post('/courses/:courseId',userMiddleware,async (req : Request, res : Response ) => {
    const courseId = req.params.courseId;
    //@ts-ignore
    const userId = req.userId;
    try {
        const purchase = await User.findByIdAndUpdate(userId,{
            $push : {
                purchasedCourses : courseId
            }
        })
        if(purchase == null){
            return res.send({
                message : 'Invalid Token'
            })
        }else{
            return res.send({
                message : "Course Purchased Successfully"
            })
        }
    } catch (error) {
        res.send({
            message : 'something went Wrong !! try again'
        })
    }
})





router.get('/purchasedcourses',userMiddleware, async (req : Request,res : Response) => {
    //@ts-ignore
    const userId = req.userId;
    try {
        const purchasedcourses = await User.findById(userId).populate('purchasedCourses');
        if(purchasedcourses == null){
            res.send({
                message : 'something went Wrong !! try again'
            })
        }else{
            res.send({
                purchasedCourses : purchasedcourses.purchasedCourses
            })
        }
    } catch (error) {
        res.send({
            message : 'something went Wrong !! try again'
        })
    }
    
})















