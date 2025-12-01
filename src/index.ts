import express from "express"
const app = express();
app.use(express.json());

import {router as UserRouter} from './routes/user' 
import { router as AdminRouter } from "./routes/admin";



app.use('/user',UserRouter);
app.use('/admin',AdminRouter);

app.listen(3000)
