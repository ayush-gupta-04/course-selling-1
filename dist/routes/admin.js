"use strict";
//Important to take care in typeScript.
//1. Request, Response, NextFuntion.
//2. RequestHandler.
//3. No need to give types in callback function parameter.
//4. No need to specify the type of variable which gets its value from a funciton.
//   Specify only when it is of type (unknown)....to ANY
//5. //@ts-ignore
//6. Declaration of userDefined values requires type validation.
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
exports.router = (0, express_1.Router)();
const index_1 = require("../zodSchema/index");
const index_2 = require("../zodSchema/index");
const db_1 = require("../db");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const admin_1 = require("../middleware/admin");
const db_2 = require("../db");
const index_3 = require("../zodSchema/index");
//no need to give request, response type.
exports.router.post('/signup', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const body = req.body;
    const format = index_1.SignupSchema.safeParse(body);
    if (format.success) {
        try {
            const alreadyExist = yield db_1.Admin.findOne({
                username: body.username
            });
            if (typeof alreadyExist == null) {
                try {
                    const { _id } = yield db_1.Admin.create(body);
                    const PromisifiedToken = new Promise((resolve, reject) => {
                        jsonwebtoken_1.default.sign({ adminId: _id }, config_1.JWT_SECRET, {}, (err, token) => {
                            if (err) {
                                reject(err);
                            }
                            else {
                                resolve(token);
                            }
                        });
                    });
                    PromisifiedToken.then((token) => {
                        //token can be anything... thats'y
                        if (typeof token == 'string') {
                            res.send({
                                message: 'Admin Created Successfully',
                                token: token
                            });
                        }
                        else {
                            return res.send({
                                message: 'something went Wrong !! try again'
                            });
                        }
                    }).catch(() => {
                        return res.send({
                            message: 'something went Wrong !! try again'
                        });
                    });
                }
                catch (error) {
                    return res.send({
                        message: 'something went Wrong !! try again'
                    });
                }
            }
            else {
                return res.send({
                    message: 'Already registered with this email'
                });
            }
        }
        catch (error) {
            return res.send({
                message: 'something went Wrong !! try again'
            });
        }
    }
    else {
        return res.send({
            message: format.error.errors.map((err) => {
                return (err.message);
            })
        });
    }
}));
exports.router.post('/signin', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const body = req.body;
    const format = index_2.SigninSchema.safeParse(body);
    if (format.success) {
        try {
            const exist = yield db_1.Admin.findOne({
                username: body.username
            });
            if (exist != null) {
                //checking if password matches
                if (exist.password != body.password) {
                    return res.send({
                        message: 'Password incorrect'
                    });
                }
                const PromisifiedToken = new Promise((reslove, reject) => {
                    jsonwebtoken_1.default.sign({ adminId: exist._id }, config_1.JWT_SECRET, {}, (err, token) => {
                        if (err) {
                            reject(err);
                        }
                        else {
                            reslove(token);
                        }
                    });
                });
                PromisifiedToken.then((token) => {
                    if (typeof token == 'string') {
                        res.send({
                            token: token
                        });
                    }
                    else {
                        return res.send({
                            message: 'something went Wrong !! try again'
                        });
                    }
                }).catch(() => {
                    res.send({
                        message: 'something went Wrong !! try again'
                    });
                });
            }
            else {
                return (res.send({
                    message: 'Incorrect Credentials'
                }));
            }
        }
        catch (error) {
            res.send({
                message: 'something went Wrong !! try again'
            });
        }
    }
    else {
        return (res.send({
            message: format.error.errors.map((err) => {
                return err.message;
            })
        }));
    }
}));
exports.router.post('/courses', admin_1.adminMiddleware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const body = req.body;
    const format = index_3.newCourseSchema.safeParse(body);
    if (format.success) {
        try {
            const courseData = yield db_2.Course.create(body);
            res.send({
                message: 'Course created successfully',
                courseId: courseData._id
            });
        }
        catch (error) {
            res.send({
                message: 'something went Wrong !! try again'
            });
        }
    }
    else {
        return (res.send({
            message: format.error.errors.map((err) => {
                return err.message;
            })
        }));
    }
}));
exports.router.get('/courses', admin_1.adminMiddleware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const courses = yield db_2.Course.find();
        res.send({
            courses: courses
        });
    }
    catch (error) {
        res.send({
            message: 'something went Wrong !! try again'
        });
    }
}));
