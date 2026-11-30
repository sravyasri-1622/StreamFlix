const jwt=require("jsonwebtoken");
const User=require("../models/User");
async function protect(req,res,next){
 try{
  const token=req.cookies.sf_token||req.headers.authorization?.replace("Bearer ","");
  if(!token)return res.status(401).json({message:"Please sign in."});
  const decoded=jwt.verify(token,process.env.JWT_SECRET);
  const user=await User.findById(decoded.userId).select("-password");
  if(!user)return res.status(401).json({message:"Account not found."});
  req.user=user;next();
 }catch(e){return res.status(401).json({message:"Session expired. Please sign in again."});}
}
function adminOnly(req,res,next){if(req.user?.role!=="admin")return res.status(403).json({message:"Administrator access required."});next();}
module.exports={protect,adminOnly};