"use strict";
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
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const express_1 = require("express");
const zodSchema_1 = require("../zodSchema");
const db_1 = require("../db");
const config_1 = require("../config");
const user_1 = require("../middleware/user");
const bcrypt_1 = __importDefault(require("bcrypt"));
exports.router = (0, express_1.Router)();
exports.router.post('/signup', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const body = req.body;
    const format = zodSchema_1.SignupSchema.safeParse(body);
    if (format.success) {
        try {
            const alreadyExist = yield db_1.User.findOne({
                username: body.username
            });
            if (alreadyExist == null) {
                try {
                    //hashing-start
                    const salt = yield bcrypt_1.default.genSalt(11);
                    const hashedPass = yield bcrypt_1.default.hash(body.password, salt);
                    //hashing-end
                    const { _id } = yield db_1.User.create({
                        firstName: body.firstName,
                        lastName: body.lastName,
                        username: body.username,
                        password: hashedPass
                    });
                    const PromisifiedToken = new Promise((resolve, reject) => {
                        jsonwebtoken_1.default.sign({ userId: _id }, config_1.JWT_SECRET, {}, (err, token) => {
                            if (err) {
                                reject(err);
                            }
                            else {
                                resolve(token);
                            }
                        });
                    });
                    PromisifiedToken.then((token) => {
                        res.send({
                            message: 'User Created Successfully',
                            token: token
                        });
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
        return (res.send({
            message: format.error.errors.map((err) => {
                return err.message;
            })
        }));
    }
}));
exports.router.post('/signin', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const body = req.body;
    const format = zodSchema_1.SigninSchema.safeParse(body);
    if (format.success) {
        try {
            const exist = yield db_1.User.findOne({
                username: body.username
            });
            if (exist != null) {
                //checking if password matches
                const givenPassword = body.password;
                const result = yield bcrypt_1.default.compare(givenPassword, exist.password);
                if (!result) {
                    return res.send({
                        message: 'Password incorrect'
                    });
                }
                const PromisifiedToken = new Promise((reslove, reject) => {
                    jsonwebtoken_1.default.sign({ userId: exist._id }, config_1.JWT_SECRET, {}, (err, token) => {
                        if (err) {
                            reject(err);
                        }
                        else {
                            reslove(token);
                        }
                    });
                });
                PromisifiedToken.then((token) => {
                    return res.send({
                        token: token
                    });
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
exports.router.get('/courses', user_1.userMiddleware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const courses = yield db_1.Course.find();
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
exports.router.post('/courses/:courseId', user_1.userMiddleware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const courseId = req.params.courseId;
    //@ts-ignore
    const userId = req.userId;
    try {
        const purchase = yield db_1.User.findByIdAndUpdate(userId, {
            $push: {
                purchasedCourses: courseId
            }
        });
        if (purchase == null) {
            return res.send({
                message: 'Invalid Token'
            });
        }
        else {
            return res.send({
                message: "Course Purchased Successfully"
            });
        }
    }
    catch (error) {
        res.send({
            message: 'something went Wrong !! try again'
        });
    }
}));
exports.router.get('/purchasedcourses', user_1.userMiddleware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    //@ts-ignore
    const userId = req.userId;
    try {
        const purchasedcourses = yield db_1.User.findById(userId).populate('purchasedCourses');
        if (purchasedcourses == null) {
            res.send({
                message: 'something went Wrong !! try again'
            });
        }
        else {
            res.send({
                purchasedCourses: purchasedcourses.purchasedCourses
            });
        }
    }
    catch (error) {
        res.send({
            message: 'something went Wrong !! try again'
        });
    }
}));
