"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
const user_1 = require("./routes/user");
const admin_1 = require("./routes/admin");
app.use('/user', user_1.router);
app.use('/admin', admin_1.router);
app.listen(3000);
