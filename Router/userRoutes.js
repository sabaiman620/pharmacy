const express=require('express')
const controller=require('./../controller/userController')
const authController=require('./../controller/authController')
const router=express.Router();
router.post('/createUser',controller.createUser);
router.patch('/updateProfile/:id',authController.protect,authController.restrictTo('doctor'),controller.updateProfile)
router.get('/getUser/:id',authController.protect,authController.restrictTo('admin'),controller.getUser);
router.get('/getAllUsers',controller.getAllUsers);
router.patch('/updateUser/:id',authController.protect,authController.restrictTo('admin'),controller.updateUser);
router.delete('/deleteUser/:id',authController.protect,authController.restrictTo('admin'),controller.deleteUser);
module.exports=router;

