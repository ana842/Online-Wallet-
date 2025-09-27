const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://anamaya:BWy9NFncG4mmkXH5@projectcourses.dysc20y.mongodb.net/payTM')
  .then(() => console.log('Connected!'));

const userSchema = mongoose.Schema({
    username :{
        type: String,
        required : true,
        unique : true,
        trim : true,
        minLength : 5,
        maxLength : 30,
    },
    password :{
        type: String,
        required : true,
        minLength : 5,
        maxLength : 30
    },
    firstName : {
        type: String,
        required : true,
        trim : true,
        maxLength : 30
    },
    lastName :{
        type: String,
        required : true,
        trim : true,
        maxLength : 30
    }
})

const accountSchema = mongoose.Schema({
    userID : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    balance : {
        type : Number,
        required : true
    }
})

const User = mongoose.model("User", userSchema);
const Account = mongoose.model("Account", accountSchema);
module.exports = {
    User,
    Account,
}


