const express = require('express');
const { Account } = require('../db');
const { authMiddleware } = require('../middleware');
const mongoose = require('mongoose');

const route = express.Router();

route.get("/balance", authMiddleware, async(req,res)=>{
    try{
        const acc = await Account.findOne({userID : req.userID});
        if(!acc){
            return res.status(404).json({message : "Account not found"});
        }
        res.status(200).json({
            message : "Boom",
            balance: acc.balance
        });
    }catch(err){
        console.error("Error fetching account balance:", error);
        res.status(500).json({
            message: "Internal server error",
        });
    } 
})

route.post("/transferBasic", authMiddleware, async(req,res)=>{      // the basic method to transfer from 1 user to another
    const {amount, to} = req.body;

    const acc = await Account.findOne({userID : req.userID});
    if(acc.balance < amount){
        return res.status(400).json({
            message: "Insufficient balance"
            });
        }

    const receiverAcc = await Account.findOne({userID : to});
    if(!receiverAcc){
        return res.status(404).json({
            message: "Receiver not found"
            });
    }

    await Account.updateOne({userID : req.userID},{$inc:{balance:-amount}})
    await Account.updateOne({userID : to},{$inc:{balance: amount}});
    res.status(200).json({
        message: "Transfer successful"
        })
})

// here nothing will come b/w session.startTransaction and session.commitTransaction. Nothing will come in b/w the session
route.post("/transfer", authMiddleware, async(req,res)=>{        //using mongodb transactions to revert if anything fails
    const session = await mongoose.startSession();

    session.startTransaction();
    const {to, amount} = req.body;
    const acc = await Account.findOne({userID:req.userID}).session(session);
    if(!acc || acc.balance < amount){
        await session.abortTransaction();
        return res.status(400).json({
            message: "Insufficient balance / Invalid Account"
        });
    }
    const receiverAcc = await Account.findOne({userID:to}).session(session);
    if(!receiverAcc){
        await session.abortTransaction();
        return res.status(404).json({
            message: "Receiver not found"
        });
    }
    await Account.updateOne({userID : req.userID},{$inc:{balance:-amount}}).session(session);
    await Account.updateOne({userID : to},{$inc:{balance:amount}}).session(session);

    await session.commitTransaction();
    res.status(200).json({
        message: "Transfer successful"
    });
})

module.exports = route;
