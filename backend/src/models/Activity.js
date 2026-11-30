const mongoose=require("mongoose");
const schema=new mongoose.Schema({
 profile:{type:mongoose.Schema.Types.ObjectId,ref:"Profile",required:true},
 movie:{type:mongoose.Schema.Types.ObjectId,ref:"Movie",required:true},
 progress:{type:Number,default:0,min:0,max:100},
 updatedAt:{type:Date,default:Date.now}
},{timestamps:true});
schema.index({profile:1,movie:1},{unique:true});
module.exports=mongoose.model("Activity",schema);