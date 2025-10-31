const mongoose=require('mongoose');
const bcrypt=require('bcrypt');
const crypto=require('crypto');
const UserSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,'plz enter your first name']
    },
     
    email:{
        type:String,
        required:[true,'Plz enter your email'],
        unique:true
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    role:{
         type:String,
         required:true,
         enum:['admin','patient','doctor'],
        default:'patient'
     },
     education:{
        type:String,
        required:false, 
     },
     specialization:{
        type:String,
        required:false
     },
     experience:{
        type:String,
        required:false, 
     },
     availabilityTime:{
        type:String,
        required:false, 
     },
     profileCompleted:{
      type:Boolean,
      default:false

     },
     isOtpVerified:{
      type:Boolean,
      default:false
     }
})
UserSchema.methods.passwordReset=function(){
   const resetToken=crypto.randomBytes(32).toString('hex')
   this.passwordResetToken=crypto.createHash('sha256').update(resetToken).digest('hex')
   this.resetTokenExpiresIn=Date.now()+10*60*1000
   return resetToken
}
UserSchema.pre('save',async function(next){
    console.log('Password is being hashed...');
   if(!this.isModified('password'))
    return next();
    this.password= await bcrypt.hash(this.password,10);
    console.log('Password hashed:', this.password); 
     next();
}
)
const User=mongoose.model('User',UserSchema);
module.exports=User;
