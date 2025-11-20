const joi = require('joi');

const checkStrongPassword = (passwordStr)=>{
    const reg1 = /^[a-z]$/;
    const reg2 = /^[A-Z]$/;
    const reg3 = /^[!@#$%^&*()\-_=+{};:,<.>]$/;
    const reg4 = /^[0-9]$/;
    
    const strongPasswordValue = [];
   
    for(let ele of passwordStr){
       if(ele.match(reg1)){
        strongPasswordValue.push(1);
       }else  if(ele.match(reg2)){
          strongPasswordValue.push(2);
       }else if(ele.match(reg3)){
        strongPasswordValue.push(3);
         
       }else if(ele.match(reg4)){
        strongPasswordValue.push(4);
          
       } 
    }
    return strongPasswordValue.includes(1)&&strongPasswordValue.includes(2)&&strongPasswordValue.includes(3)&&strongPasswordValue.includes(4); 
}


const userRegisterValidationSchema = joi.object({
    username:joi.string().trim().required().min(4).max(64).custom((value,helpers)=>{
        const regex = /^[a-zA-Z0-9_.@]+$/;
        if(!regex.test(value)){
            return helpers.error('any.invalid',{message:'Username can only contain alphabets in lowercase or uppercase,numbers and special characters . _ @ '});
        }else {
            return value;
        }
    }),
    name:joi.string().trim().required().min(4).max(64),
    email:joi.string().email().trim().required().lowercase().min(4).max(64),
    password:joi.string().trim().required().min(8).max(64).custom((value,helpers)=>{
        if(!checkStrongPassword(value)){
            return helpers.error('any.invalid',{message:'Password must contain at least one lowercase,uppercase,number & special character'});
        }else{
            return value;
        }
    }),
    dateOfBirth:joi.date().required().less(new Date),
    bio:joi.string().max(128),
})

const userLoginValidationSchema = joi.object({
    username:joi.string().trim().min(4).max(64),
    email:joi.string().email().trim().lowercase().min(4).max(64),
    password:joi.string().trim().required().min(8).max(64)
})

module.exports = {userRegisterValidationSchema,userLoginValidationSchema};