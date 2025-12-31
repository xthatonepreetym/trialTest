import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
dotenv.config();
const app=express();
app.use(cors());app.use(express.json());

let orders=[];
let riders=['Alex','Brian','Cynthia'];

app.post('/login',(req,res)=>{
 if(req.body.username==='admin'&&req.body.password==='fastbite')
  res.json({token:jwt.sign({role:'admin'},process.env.JWT_SECRET)});
 else res.status(401).end();
});

app.post('/stk',(req,res)=>{
 const id=Date.now();
 orders.push({...req.body, id, status:'paid', rider:riders[id%riders.length]});
 console.log('SMS: Order received');
 res.json({id});
});

app.get('/orders',(req,res)=>{
 try{jwt.verify(req.headers.authorization,process.env.JWT_SECRET);res.json(orders);}
 catch{res.status(403).end();}
});

app.post('/status',(req,res)=>{
 const o=orders.find(x=>x.id==req.body.id);
 if(o){o.status=req.body.status; console.log('SMS: status update');}
 res.json({ok:true});
});

app.listen(4000);