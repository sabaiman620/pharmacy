const nodemailer=require('nodemailer');
const sendEmail=async(options)=>{           //{to,subject,message} from authController
    const transporter=nodemailer.createTransport({
        host:process.env.HOST,
        port:process.env.PORT_EMAIL,
        //secure:false,
        //requireTLS:true,
        auth:{
            user:process.env.USER,
            pass:process.env.PASS,
        }
    })
    const mailOptions={
        from:'sabaiman620@gmail.com',
        to:options.to,
        subject:options.subject,
        text:options.message
    }
    await
    transporter.sendMail(mailOptions)
    console.log('Email sent to Client');
}
module.exports=sendEmail;