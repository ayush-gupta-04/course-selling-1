import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';
import { RequestHandler } from 'express-serve-static-core';


export const userMiddleware : RequestHandler = (req,res,next) => {
    const auth = req.headers.authorization;
    if(!auth){
        return res.send({
            message : 'Authorization Failed'
        })
    }
    const token = auth.split(" ")[1];
    const promisifiedDecode = new Promise((resolve,reject) => {
        jwt.verify(token,JWT_SECRET,(_err,_decode) => {
            if(_err){
                reject(_err)
            }else{
                resolve(_decode)
            }
        })
    })
    promisifiedDecode.then((decode : any) => {
        if(decode == null){
            return res.send({
                message : 'Authorization Failed'
            })
        }
        if(decode.userId != null){
            //@ts-ignore
            req.userId = decode.userId;
            next()
        }
    }).catch((err) => {
        res.send({
            message : 'Authorization Failed'
        })
    })
}