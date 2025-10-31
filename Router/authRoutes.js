const express=require('express');
const controller=require('./../controller/authController');
const router=express.Router();
router.post('/signUp',controller.signUp);
router.post('/emailOtp',controller.emailOtp);
router.post('/otpVerification',controller.otpVerification);
router.post('/login',controller.login);
router.post('/forgetPassword',controller.forgetPassword);
module.exports=router;
