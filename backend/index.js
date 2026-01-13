import express from "express";
import cors from 'cors';
import connectToDB from "./dbconfig.js";
import { ObjectId } from "mongodb";
import jwt from 'jsonwebtoken';
import cookieParser from "cookie-parser";
import dotenv from 'dotenv';
dotenv.config();
const db = await connectToDB();
const collection = db.collection('ToDos');
const users = db.collection('users')
const app = express();
const jwtKey = process.env.JWT_SECRET_KEY;
app.use(express.urlencoded({extended:true}))
app.use(express.json());
app.use(cors({
    origin:'http://localhost:5174',
    credentials:true
}))
app.use(cookieParser());
async function verifyJwtToken(req, res, next){
    const token = req.cookies.token;
    console.log('verifyJwtToken token : ',token);
    jwt.verify(token,jwtKey,(error, user)=>{
        if(error){
            res.json({
                success:false,
                message:'invalid token',
                error
            })
        }else{
            console.log(user);
            next();
        }

    })
   
}
app.get('/', verifyJwtToken, async(req, res)=>{
    // console.log('cookie : ', req.cookies);
    try{
    const data = await collection.find().toArray();
    if(data){
        res.send({
            success:true,
            message:"data fetched successfully",
            data
        })
    } else{
            res.send({
                success:false,
                message:'something went wrong try after sometime'
            })
    }}catch(error){
        res.send("Something went wrong");
    }
})
app.post('/add',verifyJwtToken, async(req, res)=>{
        const result =await collection.insertOne(req.body);
        console.log(req.body)
        if(result){
            res.send({message:'task added successfully', success:true, result})
        }
        else{
            res.send({success:false, message:'Something went wrong', result})
        }
})
app.delete('/delete/:id', verifyJwtToken, async(req, res)=>{
        const id = req.params.id;
        console.log(id);
        const result = await collection.deleteOne({_id: new ObjectId(id)});
        if(result){
            res.send({
                success:true,
                message:'Task deleted successfully'
            })
        }else{
            res.send('Something went wrong');
        }
})
app.get('/task/:id', verifyJwtToken, async(req, res)=>{
    const id = req.params.id;
    const task = await collection.findOne({_id: new ObjectId(id)});
    // console.log(task)
    res.json(task);
})
  app.put('/update/:id', verifyJwtToken, async (req, res) => {
  const id = req.params.id;
  console.log(req.body, ': this data is received from frontend');
  console.log(id);
    const result = await collection.updateOne({_id: new ObjectId(id)},{$set:{title:req.body.title, desc:req.body.desc}})
    res.send('data received')
  })
app.delete('/delete-multiple',verifyJwtToken ,(req, res)=>{
    console.log('on server',req.body);
    let ids=req.body;
    ids = ids.map(id=>new ObjectId(id));
    console.log(ids)
    let result = collection.deleteMany({_id:{$in:ids} })

})
app.post('/signup', async (req, res)=>{
    let data = req.body;
    // console.log(data);
    const result = await users.insertOne(data);
    if(result){
        res.json({
            success:true,
            message:'User signed up successfully'
        })
    }
    else{
        res.send({
            success:false,
            message:'User could not sign in'
        })
    }
    
})
app.post('/login', async (req, res)=>{
    const user= req.body;
    // console.log(req.body);
    // res.json(req.body);
    const result = await users.findOne({email: user.email, password: user.password});
    if(result){
        console.log(result);
        jwt.sign(result,jwtKey,{expiresIn:'5d'}, (err, token)=>{
            if(err){
                res.json({
                    success:false,
                    message:err.messaage
                })
            }else{
                res.cookie('token', token)
                console.log('cookie: ',res.cookie.token)
                res.json({
                    success:true,
                    message:'User logged in successfully',
                    token
                })
            }
        })
    }
    else{
        res.json({
            success: false,
            message:'User not found'
        })
    }
})
app.get('/logout', (req, res)=>{
    if(req.headers?.cookie?.split('=')[1]){
        console.log(req.headers.cookie.split('=')[1])
    res.clearCookie('token');
    res.json({
        success:true,
        message:'cookie cleared'
    })
    }else{
        res.json({
        success:false,
        message:'Token not passed'
    })
    }   
})
app.listen(3001, ()=>{
console.log("Server running on http://localhost:3001");
})