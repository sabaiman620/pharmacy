
const express=require('express');
const mongoose= require('mongoose');
const morgan=require('morgan');
//const cors=require('cors');
//const express_rate_limiter=require('express-rate-limit');                                   //limiting the number of requests per IP.
//const mongoSanitize=require('express-mongo-sanitize');                                      //Protects against MongoDB injection attacks and remove $ and . from queries... $gt, $ne, $or
//const xss = require('xss-clean');                                                          //Prevents Cross-Site Scripting (XSS) attacks... <script> tags
//const hpp=require('hpp');                                                                 //Prevents HTTP Parameter Pollution.../api/users?role=admin&role=user

const userRoutes=require('./Router/userRoutes');
const authRoutes=require('./Router/authRoutes');
const dotenv=require('dotenv');
const app=express();
app.use(express.json());   
dotenv.config({path:'./config.env'})
app.use(morgan('dev'));
mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log('connected to the Database.')
})
.catch((err)=>{
    console.log('Error connecting to database',err.message)
})
/*
const rateLimiter=express_rate_limiter.rateLimit({
    windowsMs:10*60*1000,
    limit:10,
    message:'Too many request plz try again'
})
app.use(cors({
    origin:['http://localhost:5173','www.xyz.com'],
    methods:['GET','POST','PATCH','PUT','DELETE'],
    allowedHeaders:['Authorization','Content-Type'],
    credentials:true
}))
app.use(rateLimiter)
app.use(
    mongoSanitize()
    ({
      allowDots: true,
      replaceWith: '_',
    }),
  );
  app.use(xss());
 app.use(hpp())
 */
app.use('/api/user',userRoutes);
app.use('/api/auth',authRoutes);

app.listen(process.env.PORT,()=>{
    console.log('server is running')
})