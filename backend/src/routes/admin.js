const router=require("express").Router();
const {protect,adminOnly}=require("../middleware/auth");
const Movie=require("../models/Movie");
const User=require("../models/User");
const Activity=require("../models/Activity");
router.use(protect,adminOnly);
router.get("/stats",async(_req,res,next)=>{try{
 const [users,movies,activity,top]=await Promise.all([User.countDocuments({role:"user"}),Movie.countDocuments(),Activity.countDocuments(),Movie.find().sort({views:-1}).limit(5).select("title views")]);
 res.json({users,movies,activity,top});
 }catch(e){next(e);}});
router.post("/movies",async(req,res,next)=>{try{const m=await Movie.create(req.body);res.status(201).json(m);}catch(e){next(e);}});
router.put("/movies/:id",async(req,res,next)=>{try{const m=await Movie.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!m)return res.status(404).json({message:"Movie not found."});res.json(m);}catch(e){next(e);}});
router.delete("/movies/:id",async(req,res,next)=>{try{const m=await Movie.findByIdAndDelete(req.params.id);if(!m)return res.status(404).json({message:"Movie not found."});res.json({message:"Movie deleted."});}catch(e){next(e);}});
module.exports=router;