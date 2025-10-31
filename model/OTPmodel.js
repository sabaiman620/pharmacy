const mongoose= require('mongoose');
const bcrypt=require('bcrypt');
const OtpSchema=new mongoose.Schema({
    userID:{
        type:String
    },
    otp:{
         type:String
    },
    expiresIn:{
        type:Date
    }
})
OtpSchema.methods.generateOtp=async function(){
   const otps=Math.floor(1000+Math.random()*9000).toString();
   this.otp= await bcrypt.hash(otps,10);
   this.expiresIn=Date.now()+10*60*1000;
   return otps;
}
const Otp=mongoose.model('Otp',OtpSchema);
module.exports=Otp;
