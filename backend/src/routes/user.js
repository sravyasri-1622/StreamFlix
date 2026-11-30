const router=require("express").Router();
const {protect}=require("../middleware/auth");
const Profile=require("../models/Profile");
const Movie=require("../models/Movie");
const Activity=require("../models/Activity");
router.use(protect);
async function ownedProfile(req,res){const p=await Profile.findOne({_id:req.headers["x-profile-id"],user:req.user._id});if(!p)res.status(400).json({message:"Choose a valid profile first."});return p;}
router.get("/watchlist",async(req,res,next)=>{try{const p=await ownedProfile(req,res);if(!p)return;const fresh=await Profile.findById(p._id).populate("watchlist");res.json(fresh.watchlist||[]);}catch(e){next(e);}});
router.post("/watchlist/:movieId",async(req,res,next)=>{try{const p=await ownedProfile(req,res);if(!p)return;const m=await Movie.findById(req.params.movieId);if(!m)return res.status(404).json({message:"Movie not found."});await Profile.updateOne({_id:p._id},{$addToSet:{watchlist:m._id}});res.json({message:"Added to your list."});}catch(e){next(e);}});
router.delete("/watchlist/:movieId",async(req,res,next)=>{try{const p=await ownedProfile(req,res);if(!p)return;await Profile.updateOne({_id:p._id},{$pull:{watchlist:req.params.movieId}});res.json({message:"Removed from your list."});}catch(e){next(e);}});
router.get("/history",async(req,res,next)=>{try{const p=await ownedProfile(req,res);if(!p)return;res.json(await Activity.find({profile:p._id}).populate("movie").sort({updatedAt:-1}));}catch(e){next(e);}});
router.post("/history/:movieId",async(req,res,next)=>{try{const p=await ownedProfile(req,res);if(!p)return;const m=await Movie.findById(req.params.movieId);if(!m)return res.status(404).json({message:"Movie not found."});const progress=Math.min(100,Math.max(0,Number(req.body.progress)||0));await Activity.findOneAndUpdate({profile:p._id,movie:m._id},{progress,updatedAt:new Date()},{upsert:true,new:true});if(progress>0)await Movie.updateOne({_id:m._id},{$inc:{views:1}});res.json({message:"Viewing progress saved."});}catch(e){next(e);}});
module.exports=router;