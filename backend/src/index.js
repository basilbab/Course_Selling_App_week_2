import express from 'express'
import cors from 'cors'
import authRouter from './routes/auth_routes.js'
import path from "path";
import { fileURLToPath } from "url";

const app = express()
app.use(cors())
app.use(express.json())
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, '../../frontend')));
app.get('/signup', function(req,res){
    res.sendFile(path.join(__dirname, "../../frontend/signup.html"));
})
app.get('/admin_dash', function(req,res){
    res.sendFile(path.join(__dirname, "../../frontend/dashboard_admin.html"));
})
app.get('/user_dash', function(req,res){
    res.sendFile(path.join(__dirname, "../../frontend/dashboard_user.html"));
})
app.get('/signin', function(req,res){
    res.sendFile(path.join(__dirname, "../../frontend/signin.html"));
})
app.use('/admin', authRouter)
app.use('/user', authRouter)


app.listen(3000,()=>{
    console.log("Server running on port 3000")
})