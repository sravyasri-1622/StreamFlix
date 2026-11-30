const router=require("express").Router();
const Movie=require("../models/Movie");
router.get("/",async(req,res,next)=>{try{
 const q={};
 if(req.query.genre)q.genre={$in:[new RegExp("^"+req.query.genre+"$","i")]};
 if(req.query.search)q.title={$regex:req.query.search.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),$options:"i"};
 if(req.query.language)q.language=req.query.language;
 const movies=await Movie.find(q).sort({featured:-1,views:-1,createdAt:-1});
 res.json(movies);
 }catch(e){next(e);}});
router.get("/:id",async(req,res,next)=>{try{const m=await Movie.findById(req.params.id);if(!m)return res.status(404).json({message:"Title not found."});res.json(m);}catch(e){next(e);}});
module.exports=router;