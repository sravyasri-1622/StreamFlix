const mongoose=require("mongoose");
const schema=new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
 name:{type:String,required:true,trim:true,maxlength:30},
 avatar:{type:String,default:"https://api.dicebear.com/8.x/bottts-neutral/svg?seed=streamflix"},
 isKids:{type:Boolean,default:false},
 watchlist:[{type:mongoose.Schema.Types.ObjectId,ref:"Movie"}]
},{timestamps:true});
module.exports=mongoose.model("Profile",schema);