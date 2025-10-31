const Otp=require('./../model/OTPmodel');
const User=require('./../model/userModel');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
const sendEmail =require('./../Utils/Email');
exports.signUp=async (req,res)=>{
    try{
        const {name,email,password,role}=req.body; 
        const userExist=await User.findOne({email});
        if(userExist){
           return res.status(400).json({
                message:'user already exist'
            })
        }
        const newUser=await User.create({name,email,password,role});
        
        try{
            const message='Welcome to our platform'
            await sendEmail({                
                to:newUser.email,
                subject:'Welcome Email',    
                message:message
            });
            return res.status(201).json({
                status:'success',
                data:{
                    newUser
                }
            });
          
        }catch(err){
           return res.status(500).json({
                message:err.message
            });
        }

    }catch(err){
        console.error(err),
        res.status(500).json({
            status:'Error',
            message:'server error'
        })
    }
}
exports.emailOtp=async (req,res)=>{
    const{email}=req.body;
    if(!email){
        return res.status(400).json({
            message:'plz provide email'
    })
   }  
    const existingUser= await User.findOne({email});
    if(!existingUser){
        return res.status(404).json({
            message:'user with this email does not exist'
        })
    }
    const createOtp=new Otp({userID:existingUser._id});
    const otp=await createOtp.generateOtp();
    const saveOtp=await createOtp.save()
    console.log(saveOtp);
try{
    const message=`4_digit OTP verification code for loggin : ${otp}`
    await sendEmail({              
        to:existingUser.email,
        subject:'OTP',  
        message:message
    })
    res.status(200).json({
        message:'OTP sent to your email',
    })
}catch(err){
    await createOtp.deleteOne();   
    res.status(500).json({
        message:err.message
    })
}
};
exports.otpVerification=async(req,res)=>{
    const {email,otp}=req.body;
    if(!email||!otp){
       return res.status(400).json({
            status:'fail',
            message:'plz enter your email and OTP'         
           })
    }
try{
    
    const user=await User.findOne({email});
    if(!user){
       return res.status(404).json({
            message:'User not found'
        })
    }
    const otpVar= await Otp.findOne({userID:user._id});
    if(!otpVar){
       return res.status(404).json({
            status:'fail',
            message:'OTP not found'
        })
    }
    const isMatch=await bcrypt.compare(otp,otpVar.otp);
    if(!isMatch){
       return res.status(404).json({
            status:'fail',
            message:'invalid OTP'
        })
    } 
    if(isMatch){
     user.isOtpVerified=true;
    }
    await user.save();
    await otpVar.deleteOne();
    return res.status(200).json({
        status:'success',
        message:'Otp verified successfully',
    })   
}catch(err){
    res.status(400).json({
        status:'fail',
        message:err.message
    })
}
}
const signToken=(userId)=>{
    return jwt.sign({id:userId},'my-secret-key-004',{expiresIn:'7d'});
}
exports.login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        if(!email||!password){
           return res.status(400).json({
                status:'fail',
                message:'plz enter your email and password'         
               })
        }
        const authuser=await User.findOne({email}).select('password')
        if(!authuser){
            res.status(404).json({
                status:'fail',
                message:'Invalid user'
            })
        }
        const isMatch=await bcrypt.compare(password,authuser.password)
        if(!isMatch){
            res.status(404).json({
                status:'fail',
                message:'invalid password'
            })
        }
        if(!authuser.isOtpVerified){
            return res.status(404).json({
                status:'fail',
                message:'OTP verification required'
            })
        }
        const token=signToken(authuser._id);
        res.status(200).json({
               status:'success',
               message:'User login successfully',
               data:{
                authuser,token
               }
        })
    }catch(err){
        res.status(400).json({
            status:'fail',
            message:err.message
        })
    }
}
exports.protect=async(req,res,next)=>{
    let token;
    if(req.headers.authorization&&req.headers.authorization.startsWith('Bearer')){
      token=req.headers.authorization.split(' ') [1]; 
    }
      if(!token){
        res.status(400).json({
            status:'failed',
            message:'token not found'
        })
      }
    const decode=jwt.verify(token,'my-secret-key-004')
    const currentUser=await User.findById(decode.id)
    console.log(currentUser);
    req.user=currentUser;
    console.log('User role:', req.user.role);
    next()
}
exports.restrictTo=(...roles)=>{            
    return(req,res,next)=>{                
        if(!roles.includes(req.user.role)){ 
          return res.status(403).json({
        status:'faild',
        message:'you are not allowed to access this resource'
        });
    }
    next();
    }
}
exports.forgetPassword=async(req,res)=>{
    const{email}=req.body;
    if(!email){
        res.status(400).json({
            message:'plz provide email'
    })
}  
    const existingUser= await User.findOne({email});
    if(!existingUser){
        return res.status(404).json({
            message:'user with this email does not exist'
        })
    }
    const resetToken=existingUser.passwordReset(); 
    await existingUser.save({validateBeforeSave:false})
    const resetUrl=`${req.protocol}://${req.get('host')}/api/auth/forgotPassword/${resetToken}`
    console.log(resetUrl);
try{
    const message=`forgot your password submit patch request ${resetUrl}`
    await sendEmail({                
        to:existingUser.email,
        subject:'forgot password email',   
        message:message
    })
    res.status(200).json({
        message:'Reset token sent to your email'
    })
}catch(err){
    existingUser.passwordResetToken=undefined;    
    existingUser.resetTokenExpiresIn=undefined;
    await existingUser.save({validateBeforeSave:false});   
    res.status(500).json({
        message:err.message
    })
}
}