const Review = require('./../model/reviewModel')
const Appoint=require('./../model/appointmentModel')
exports.leftReview=async(req,res)=>{
    try{
        const {doctorID}=req.body
        const appoint=await Appoint.findOne({doctorID,userID:req.user._id,status:'Confirmed'})
        if(!appoint){
            return res.status(400).json({
                message:'You cannot left review without appointment'
            })
        }
        const review=await Review.create({...req.body,userID:req.user._id})
        res.status(201).json({
            status:'success',
            data:{
                review
            }
        })
    
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.getDoctorReviews=async(req,res)=>{
    try{
        const doctorID=req.params._id
        const review=await Review.find({doctorID}).populate('userID','name').populate('doctorID','name')
        res.status(200).json({
            status:'success',
            data:{
                review
            }
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.deleteReview=async(req,res)=>{
    try{
        const review=await Review.findByIdAndDelete(req.params.id)
        res.status(204).json({
            status:'success',
            message:'Review deleted',
            data:null
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}