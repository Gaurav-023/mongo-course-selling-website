//Implementing MONGO DB with JWT Authentication
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();
mongoose.connect(process.env.MONGO_URL);

//Defining Admin Schema

const AdminSchema = new mongoose.Schema({
    username: String,
    password: String,
});

//Defining User Schema

const UserSchema = new mongoose.Schema({

    username: String,
    password: String,
    purchasedCourses: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
    }]
});


//Defining CourseSchema
const CourseSchema = new mongoose.Schema({
    title: String,
    description: String,
    imageLing: String,
    price: number

});

//Defining Model

const Admin = mongoose.model('Admin', AdminSchema);
const User = mongoose.model('User', UserSchema);
const Course = mongoose.model('Course', CourseSchema);

//Exporting Model

module.exports = {
    Admin,
    User,
    Course,
}