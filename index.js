const express=require('express');

const app=express()
app.use(express.json());
require('dotenv').config();
const cors=require('cors');
app.use(cors());
const router=require('./routes/router')
const connectToDb=require('./config/db')


const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dns.resolveSrv(
  "_mongodb._tcp.cluster0.gcsxf4j.mongodb.net",
  (err, records) => {
    console.log("DNS TEST:");
    console.log(err || records);
  }
);



connectToDb();
app.use('/api',router);
app.get('/api',(req,res)=>{
    res.send("api working fine ");
})
app.get('/',(req,res)=>{
    res.send("api working fine ");
})
module.exports = app;










// console.log(process.env.MONGODB_URL)
// app.listen(process.env.PORT,()=>{
//     console.log(`Server is running on port ${process.env.PORT}`);
// })
    


