const User=require('./../model/userModel');
exports.updateProfile=async(req,res)=>{
    try{
        const {id}=req.params;
        const{education,specialization,experience,availabilityTime}=req.body
        const doctor=await User.findById(id)
        if(!doctor||doctor.role!=='doctor')
            res.status(400).json({
             message:'User is not a doctor'
        })
        doctor.education=education;
        doctor.specialization=specialization;
        doctor.experience=experience;
        doctor.availabilityTime=availabilityTime;
        if(education&&specialization&&experience&&availabilityTime){
            doctor.profileCompleted=true;
        }
        await doctor.save();
        res.status(200).json({
            status:'success',
            message:'Doctor profile updated successfully',
            data:{
                doctor
            }
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.createUser=async(req,res)=>{
    try{
        const user=await User.create(req.body)
        res.status(201).json({
            status:'success',
            data:{
                user
            }
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.getAllUsers=async(req,res)=>{
    try{
        const user=await User.find()
        res.status(200).json({
            status:'success',
            results:user.length,
            data:{
                user
            }
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.updateUser=async(req,res)=>{
try{
    const user=await User.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.status(200).json({
        status:'success',
        data:{
            user
        }

        })
}catch(err){
    res.status(400).json({
        status:'fail',
        message:err.message
        
    })
}
}
exports.getUser=async(req,res)=>{
    try{
        const user=await User.findById(req.params.id)
        res.status(200).json({
            status:'success',
            data:{
                user
            }
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}
exports.deleteUser=async(req,res)=>{
    try{
        const user=await User.findByIdAndDelete(req.params.id)
        res.status(204).json({
            status:'success',
            message:'User deleted',
            data:null
        })
    }catch(err){
        res.status(400).json({
            status:'failed',
            message:err.message
        })
    }
}