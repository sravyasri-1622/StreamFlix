const mongoose=require("mongoose");
const schema=new mongoose.Schema({
 title:{type:String,required:true,trim:true},
 description:{type:String,required:true},
 genre:[String],language:{type:String,default:"English"},
 year:Number,rating:{type:String,default:"U/A 13+"},
 poster:{type:String,required:true},backdrop:{type:String,required:true},
 trailerUrl:String,videoUrl:String,
 featured:{type:Boolean,default:false},views:{type:Number,default:0}
},{timestamps:true});
module.exports=mongoose.model("Movie",schema);