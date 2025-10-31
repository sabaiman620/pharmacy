const mongoose=require('mongoose');
const reviewSchema=new mongoose.Schema({
    userID:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User',
    required:true
   },
   doctorID:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User',
    required:true
   },
   reviews:{
    type:String,
    required:true
   },
   rating:{
    type:Number
   }
})
const review=mongoose.model('review',reviewSchema);
module.exports=review;