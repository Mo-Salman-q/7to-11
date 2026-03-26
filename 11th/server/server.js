const express=require("express"),mongoose=require("mongoose"),cors=require("cors"),
bcrypt=require("bcryptjs");
const app=express();
app.use(cors()); app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/jiocinema")
.then(()=>console.log("MongoDB Connected")).catch(err=>console.log(err));

const User=mongoose.model("User",{name:String,email:{type:String,unique:true},password:String});
app.post("/api/signup",async(req,res)=>{
const {name,email,password}=req.body;
const exist=await User.findOne({email});
if(exist) return res.status(400).json("User exists");
const hashed=await bcrypt.hash(password,10);
await new User({name,email,password:hashed}).save();
res.json("Signup success");
});
app.post("/api/login",async(req,res)=>{
const {email,password}=req.body;
const user=await User.findOne({email});
if(!user) return res.status(400).json("No user");
const match=await bcrypt.compare(password,user.password);
if(!match) return res.status(400).json("Wrong password");
res.json("Login success");
});
app.get("/api/users",async(req,res)=>res.json(await User.find()));
app.listen(5000,()=>console.log("Server running on port 5000"));