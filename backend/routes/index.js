const express = require('express');
const userRouter = require('./user');
const accRouter = require('./account');
const router = express.Router();

router.use("/user",userRouter);         
router.use("/account",accRouter);

module.exports = router;

//requests will look something like this & will be routed as per the request
// /api/v1/user
// /api/v1/account...