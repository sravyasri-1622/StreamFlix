const router=require("express").Router();
const Profile=require("../models/Profile");
const {protect}=require("../middleware/auth");
router.use(protect);
router.get("/",async(req,res,next)=>{try{res.json(await Profile.find({user:req.user._id}));}catch(e){next(e);}});
router.post("/",async(req,res,next)=>{try{
 const count=await Profile.countDocuments({user:req.user._id});
 if(count>=5)return res.status(400).json({message:"You can create up to five profiles."});
 if(!req.body.name?.trim())return res.status(400).json({message:"Profile name is required."});
 const p=await Profile.create({user:req.user._id,name:req.body.name.trim(),isKids:!!req.body.isKids});
 await req.user.updateOne({$push:{profiles:p._id}});res.status(201).json(p);
 }catch(e){next(e);}});
router.delete("/:id",async(req,res,next)=>{try{
 const count=await Profile.countDocuments({user:req.user._id});
 if(count<=1)return res.status(400).json({message:"Keep at least one profile."});
 const p=await Profile.findOneAndDelete({_id:req.params.id,user:req.user._id});
 if(!p)return res.status(404).json({message:"Profile not found."});
 await req.user.updateOne({$pull:{profiles:p._id}});res.json({message:"Profile deleted."});
 }catch(e){next(e);}});
module.exports=router;