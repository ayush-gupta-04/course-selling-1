import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';
import { RequestHandler } from 'express-serve-static-core';

type decodeToken = {
    adminId : string,
    iat : number
}

export const adminMiddleware : RequestHandler = (req,res,next) => {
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
    promisifiedDecode.then((decode) => {
        if(decode == null){
            return res.send({
                message : 'Authorization Failed'
            })
        }
        else{
            //@ts-ignore
            req.adminId = decode.adminId;
            next()
        }
    }).catch((err) => {
        res.send({
            message : 'Authorization Failed'
        })
    })
}