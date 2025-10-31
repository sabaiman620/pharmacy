const express=require('express')
const controller=require('./../controller/appointController')
const authController=require('./../controller/authController')
const router=express.Router();
router.post('/bookAppointment',authController.protect,authController.restrictTo('patient'),controller.bookAppointment);
router.get('/getDoctorAppointments/:id',controller.getDoctorAppointments);
router.get('/getAllAppointments',authController.protect,controller.getAllAppointments);
router.patch('/updateAppointment/:id',authController.protect,authController.restrictTo('admin'),controller.updateAppointment);
router.delete('/deleteAppointment/:id',authController.protect,authController.restrictTo('admin'),controller.deleteAppointment);
module.exports=router;

