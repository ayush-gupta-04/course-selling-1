"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.newCourseSchema = exports.SigninSchema = exports.SignupSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.SignupSchema = zod_1.default.object({
    firstName: zod_1.default.string({ required_error: 'firstName is required', invalid_type_error: 'Name must be a String' }),
    lastName: zod_1.default.string({ required_error: 'lastName is required', invalid_type_error: 'Name must be a String' }),
    username: zod_1.default.string().email({ message: 'Enter a valid Email' }),
    password: zod_1.default.string().min(8, { message: 'Enter minimum 8 digits of password' })
});
exports.SigninSchema = zod_1.default.object({
    username: zod_1.default.string().email({ message: 'Enter a valid Email' }),
    password: zod_1.default.string().min(8, { message: 'Enter minimum 8 digits of password' })
});
exports.newCourseSchema = zod_1.default.object({
    title: zod_1.default.string({ required_error: 'Title is required', invalid_type_error: 'Title must be a String' }),
    description: zod_1.default.string({ required_error: 'description is required', invalid_type_error: 'Description must be a String' }),
    price: zod_1.default.number({ required_error: 'Price is required', invalid_type_error: 'Price must be a Number' })
});
