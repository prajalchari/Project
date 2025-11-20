const { number } = require('joi');
const mongoose = require('mongoose');

const competitionSchema = new mongoose.Schema({
    title:String,
    description:String,
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    entryFee:Number,
    participants:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:'User'
    },
    prize:Number,
    startDate:Date,
    endDate:Date,
    winner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    status:{
        type:String,
        default:'inactive'
    }
},{timestamps:true});

const Competition = new mongoose.model('Competition',competitionSchema);

module.exports = Competition;
