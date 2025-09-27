const express = require('express')
const userRouter = express.Router();
const zod = require('zod');
const {User} = require('../db');
const {Account} = require('../db');
const jwt = require('jsonwebtoken');
const JWT_SECRET = require('../config');
const {authMiddleware} = require('../middleware');

//zod object to verify the input in signup
const signupBody = zod.object({
    username : zod.string().email(),
    password : zod.string(),
    firstName : zod.string(),
    lastName : zod.string()
})

userRouter.post("/signup",async(req,res)=>{
    const {success} = signupBody.safeParse(req.body);
    if(!success){
        return res.status(411).json({
            message: "Email already taken / Incorrect inputs"
        })
    }
    const existingUser = await User.findOne({
        username : req.body.username
    })
    if(existingUser){
        return res.status(411).json({
            message: "Email already taken / Incorrect inputs"
        })
    }
    // when the input has been validated, we create a new user in our db
    // we can try to send an otp to user for email verification
    // we have to SALT & HASH the password so that the no one can look at the user password or guess it
    const user = await User.create({
        username : req.body.username,
        password : req.body.password,
        firstName : req.body.firstName,
        lastName : req.body.lastName
    })
    const userID = user._id
    const acc = await Account.create({      //giving random balance in starting as we have no bank api
        userID,
        balance : 1 + Math.random()*10000
    })

    const token = jwt.sign({
        userID
    },JWT_SECRET);
    res.json({
        message: "User created successfully",
        token: token
    })
})

//zod object to verify the input in signin
const signinBody = zod.object({
    username : zod.string().email(),
    password : zod.string()
})

userRouter.post("/signin",async(req,res)=>{
    const {success} = signinBody.safeParse(req.body)
    if(!success){
        return res.status(411).json({
            message: "Error while logging in"
        })
    }
    const user = await User.findOne({
        username : req.body.username,
        password : req.body.password
    })
    if(user){
        const token = jwt.sign({
            token
        },JWT_SECRET)
        res.status(200).json({
            message: "User logged in successfully",
            token: token
        })
        return
    }
    return res.status(411).json({
        message: "Error while logging in"
    })
})

const updateUserBody = zod.object({
    password : zod.string().optional(),
    firstName : zod.string().optional(),
    lastName : zod.string().optional()
})
userRouter.put("/",authMiddleware, async(req,res)=>{
    const {success} = updateUserBody.safeParse(req.body);
    if(!success){
        res.status(411).json({
            message: "Error while updating information"
        });
    }
    await User.updateOne({_id : req.userID},req.body);
    res.status(200).json({
        message: "User information updated successfully"
    });
});

userRouter.get("/bulk",async(req,res)=>{
    const filter = req.query.filter||"";
    const users = await User.find({
        $or : [{                // or is for the 2 querie -> we can either match on the firstName or the lastName
            firstName : {
                "$regex":filter // basically saying select * from Users where firstName like '%ana%'
            }
        },{
            lastName : {
                "$regex":filter // basically saying select * from Users where lasttName like '%ana%'
            }
        }]
    });
    res.status(200).json({
        user : users.map(user=>({
            firstName : user.firstName,
            lastName : user.lastName,
            id : user._id
        }))
    });
})

module.exports = userRouter;
