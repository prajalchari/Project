const { date, ref, boolean } = require('joi');
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username:String,
    name:String,
    email:String,
    password:String,
    dateOfBirth:Date,
    bio:String,
    profilePic:String,
    location:String,
    followers:{
        type: mongoose.Schema.Types.ObjectId,
    }   ,
     following:{
        type: mongoose.Schema.Types.ObjectId,
    }   ,
    isBanned:{
        type:Boolean,
        default:false
    },
    role:{
        type:String,
        default:'user'
    },
    loginCount:{
        type:Number,
        default:0
    }
    
},{timestamps:true});

const User = new mongoose.model('User',userSchema);
 module.exports = User;