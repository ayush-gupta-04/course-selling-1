"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const userMiddleware = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth) {
        return res.send({
            message: 'Authorization Failed'
        });
    }
    const token = auth.split(" ")[1];
    const promisifiedDecode = new Promise((resolve, reject) => {
        jsonwebtoken_1.default.verify(token, config_1.JWT_SECRET, (_err, _decode) => {
            if (_err) {
                reject(_err);
            }
            else {
                resolve(_decode);
            }
        });
    });
    promisifiedDecode.then((decode) => {
        if (decode == null) {
            return res.send({
                message: 'Authorization Failed'
            });
        }
        if (decode.userId != null) {
            //@ts-ignore
            req.userId = decode.userId;
            next();
        }
    }).catch((err) => {
        res.send({
            message: 'Authorization Failed'
        });
    });
};
exports.userMiddleware = userMiddleware;
