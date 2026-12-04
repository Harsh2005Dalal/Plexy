import express from "express";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../services/mail.service.js";

async function registerController(req, res){
    const {username, email, password} = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        $or:[{email}, {username}]
    })

    if(isUserAlreadyExists){
        return res.status(400).json({
            message:"User with this email or username already exists",
            success: false,
            err: "User already exists"
        })
    }

    const user = await userModel.create({username, email, password});

    const emailVerificationToken = jwt.sign({
        email:user.email
    }, process.env.JWT_SECRET);

    await sendEmail({
        to: email,
        subject: "Welcome to Perplexity",
        html: `
            <p>Hi ${username},</p>
            <p>Thank you registering at <strong>Perplexity</strong>, We're excited to have you onboard!</p>
            <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}">Verify Email</a>
        `
    })

    res.status(201).json({
        message: "User registered Successfully",
        success: true,
        user: {
            id: user._id,
            username: user.username,
            emai: user.email
        }
    })
    
}

async function verifyEmailController(req, res){
    const {token} = req.query;
    try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
            const user = await userModel.findOne({email: decoded.email});
        
            if(!user){
                res.status(400).json({
                    message: "Invalid Token",
                    success: false,
                    err: "User not found"
                })
            }
        
            user.verified = true;
            await user.save();
        
            const html = `
                <h1>Email Verified Successfully</h1>
                <p>Your email has been verified successfully. You can now log in to your account</p>    
            `;
        
            return res.send(html);
    }
    catch(err){
        return res.status(400).json({
            message: "Invalid or Expired token",
            success: false,
            err: err.message
        })
    }
}

async function loginController(req, res) {
    const {email, password} = req.body;

    const user = await userModel.findOne({email: email}).select("+password");

    if(!user){
        return res.status(400).json({
            message: "Invalid Email or Passwordd",
            success: false,
            err: "Invalid Email or Password"
        })
    }

    if(!user.verified){
        return res.status(400).json({
            message: "User is not verified",
            success: false,
            err: "Email not verified"
        })
    }

    const isValid = await user.comparePassword(password);

    if(!isValid){
        return res.status(400).json({
            message: "Invalid Email or Passwordddd",
            success: false,
            err: "Invalid Email or Password"
        })
    }

    const token = jwt.sign({
        id: user._id,
        username: user.username
    }, process.env.JWT_SECRET, {expiresIn: '7d'});

    res.cookie("token", token);

    return res.status(200).json({
        message: "Login Successful",
        success: true,
        user:{
            username: user.username,
            email: user.email
        }
    })


}

async function getMeController(req, res){
    const userId = req.user.id;

    const user = await userModel.findOne({_id: userId});

    if(!user){
        return res.status(404).json({
            message: "User not found",
            success: false,
            err: "User not found"
        })
    }

    res.status(200).json({
        message: "User details fetched successfully",
        success: true,
        user
    })
}

export default {registerController, loginController, verifyEmailController, getMeController};
