const appoint=require('./../model/appointmentModel')
const user=require('./../model/userModel')
exports.bookAppointment=async(req,res)=>{
    try{
        const {doctorID}=req.body
        const doctor=await user.findById(doctorID)
        if(!doctor||doctor.role!=='doctor'){
            return res.status(400).json({
                message:'Select a doctor for appointment'
            })
        }
        const appointment=await appoint.create({...req.body,userID:req.user._id,status:'Confirmed'})
        res.status(201).json({
            status:'success',
            data:{
                appointment
            }
        })
    
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.getAllAppointments=async(req,res)=>{
    try{
        const appointment=await appoint.find().populate('userID','name').populate('doctorID','name')
        res.status(200).json({
            status:'success',
            results:appointment.length,
            data:{
                appointment
            }
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.updateAppointment=async(req,res)=>{
try{
    const appointment=await appoint.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.status(200).json({
        status:'success',
        data:{
            appointment
        }

        })
}catch(err){
    res.status(400).json({
        status:'fail',
        message:err.message
        
    })
}
}
exports.getDoctorAppointments=async(req,res)=>{
    try{
        const doctorID=req.params.id
        const appointment=await appoint.find({doctorID}).populate('userID','name').populate('doctorID','name')
        res.status(200).json({
            status:'success',
            data:{
                appointment
            }
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.getLastAppointments=async(req,res)=>{
    try{
        const doctorID=req.params._id
        const lastHours=new Date(Date.now()-24*60*60*1000)
        const appointment=await appoint.find({doctorID,status:'Confirmed',createdAt:{$gte:lastHours}}).populate('userID','name').populate('doctorID','name')
        res.status(200).json({
            status:'success',
            data:{
                appointment
            }
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.deleteAppointment=async(req,res)=>{
    try{
        const appointment=await appoint.findByIdAndDelete(req.params.id)
        res.status(204).json({
            status:'success',
            message:'Appointment deleted',
            data:null
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}