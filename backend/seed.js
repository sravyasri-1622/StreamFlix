require("dotenv").config();
const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");
const Movie=require("./src/models/Movie");
const User=require("./src/models/User");
const Profile=require("./src/models/Profile");
const sample=[
{title:"Midnight Horizon",description:"A distant signal leads a small crew toward a mystery beyond the stars.",genre:["Sci-Fi","Adventure"],year:2025,rating:"U/A 13+",featured:true,poster:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=700",backdrop:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1800",videoUrl:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"},
{title:"City of Shadows",description:"A determined detective uncovers secrets hidden in a restless city.",genre:["Action","Thriller"],year:2025,rating:"U/A 16+",poster:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700",backdrop:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1800",videoUrl:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"},
{title:"Summer Days",description:"A group of friends turn an ordinary summer into an unforgettable adventure.",genre:["Comedy","Drama"],year:2024,rating:"U",poster:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700",backdrop:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1800",videoUrl:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"},
{title:"Beyond the Blue",description:"An explorer discovers a beautiful world beneath the waves.",genre:["Adventure"],year:2024,rating:"U/A 13+",poster:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=700",backdrop:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1800",videoUrl:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"},
{title:"Silent Forest",description:"A quiet weekend in the woods becomes a mystery waiting to be solved.",genre:["Thriller"],year:2025,rating:"U/A 16+",poster:"https://images.unsplash.com/photo-1448375240586-882707db888b?w=700",backdrop:"https://images.unsplash.com/photo-1448375240586-882707db888b?w=1800",videoUrl:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"},
{title:"Golden Hour",description:"Two generations learn that every new beginning has a story.",genre:["Drama","Romance"],year:2023,rating:"U",poster:"https://images.unsplash.com/photo-1500534623283-312aade485b7?w=700",backdrop:"https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1800",videoUrl:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"}
];
(async()=>{try{
 await mongoose.connect(process.env.MONGODB_URI);
 await Movie.deleteMany({});
 await Movie.insertMany(sample);
 const email=(process.env.ADMIN_EMAIL||"admin@streamflix.local").toLowerCase();
 let admin=await User.findOne({email});
 if(!admin){admin=await User.create({name:process.env.ADMIN_NAME||"StreamFlix Admin",email,password:await bcrypt.hash(process.env.ADMIN_PASSWORD||"ChangeThisAdminPassword123!",12),role:"admin"});const p=await Profile.create({user:admin._id,name:"Admin"});admin.profiles=[p._id];await admin.save();}
 console.log("Seed complete. Admin:",email);console.log("Change the seeded admin password before deployment.");
 await mongoose.disconnect();
 }catch(e){console.error(e);process.exit(1);}})();