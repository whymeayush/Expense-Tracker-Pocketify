import User from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const getJwtSecret = () => process.env.JWT_SECRET || "pocketify_super_secure_jwt_secret_key_2026_dev_prod";
const TOKEN_EXPIRES = '7d';

const createToken = (userId) => {
  return jwt.sign({ id: userId }, getJwtSecret(), { expiresIn: TOKEN_EXPIRES });
};

// Replace with your own secret key
// register a user
export async function registerUser(req, res) {
    const {name,email,password}=req.body;
    if(!name || !email|| !password){
        return res.status(400).json({
            success:false,
            message:"please fill all the details"

        });
    }
    if(!validator.isEmail(email)){
        return res.status(400).json({
            success:false,
            message:"please enter a valid email"
        }); 
    }
    if(password.length<8){
        return res.status(400).json({
            success:false,
            message:"please enter a password with at least 8 characters"
        });
    }
        try {
            if(await User.findOne({email})){
                return res.status(400).json({
                    success:false,
                    message:"user already exists"
                });
            }
            const hashed=await bcrypt.hash(password,10);
            const user=await User.create({name,email,password:hashed});
            const token=createToken(user._id);
            res.status(201).json({
                success:true,
                message:"user created successfully",
                token,
                user:{ id:user._id,name:user.name,email:user.email}
            });
        }
        catch (err){
            console.error(err);
            res.status(500).json({
                success:false,
                message:"internal server error"
            });
        }

    }



// login a user
export async function loginUser(req, res) {
    const {email,password}=req.body;
    if(!email|| !password){
        return res.status(400).json({
            success:false,
            message:"please fill all the details"
        });
    }
    try {
        const user=await User.findOne({email});
        if(!user){
            return res.status(401).json({
                success:false,
                message:"invalid credentials"
            });
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:"invalid credentials"
            });
        }
        const token=createToken(user._id);
        res.status(200).json({
            success:true,
            message:"user logged in successfully",
            token,
            user:{ id:user._id,name:user.name,email:user.email}
        });
    }
    catch (err){
        console.error(err);
        res.status(500).json({
            success:false,
            message:"internal server error"
        });
    }
}


//to get login user details
export async function getCurrentUser(req,res){
    try{
        const user=await User.findById(req.user.id).select('name email');
        if(!user){
            return res.status(404).json({
                success:false,
                message:"user not found"
            });
        }
        res.status(200).json({
            success:true,
            user
        });
    }
    catch (err){
        console.error(err);
        res.status(500).json({
            success:false,
            message:"internal server error"
        });
    }
}



// to update a user profile
export async function updateProfile(req,res){
    const {name,email}=req.body;
    if(!name || !email || !validator.isEmail(email)){ 
        return res.status(400).json({
            success:false,
            message:"please provide valid name and email"
        });
    }   
    try{
        const exists=await User.findOne( {email, _id:{ $ne: req.user.id } });
        if(exists){
            return res.status(400).json({
                success:false,
                message:"email already in use"
            });
        }
        const user=await User.findByIdAndUpdate(req.user.id,{name,email},{new:true,runValidators:true}).select('name email');
    res.status(200).json({
        success:true,
        message:"user profile updated successfully",
        user
    });
    }

    catch(err)
    {
        console.error(err);
        res.status(500).json({
            success:false,
            message:"internal server error"
        });

    }
}



// to change user password
export async function updatePassword(req, res) {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 8) {
        return res.status(400).json({
            success:false,
            message:"please provide valid current and new password"
        });
    }
    try{
        const user=await User.findById(req.user.id).select('password');
        if(!user){
            return res.status(404).json({
                success:false,
                message:"user not found"
            });
        }
const isMatch=await bcrypt.compare(currentPassword,user.password);
if(!isMatch){
return res.status(400).json({
    success:false,
    message:"current password is incorrect"
});
} user.password=await bcrypt.hash(newPassword,10);
await user.save();
res.status(200).json({
    success:true,
    message:"password changed successfully"
});
    }
    
    catch (err) {
        console.error(err);
        res.status(500).json({
            success:false,
            message:"internal server error"
        });

    }
}

    
