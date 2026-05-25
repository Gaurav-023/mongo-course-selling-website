const { Router } = require("express");
const userMiddleware = require("../middleware/user");
const { User, Course } = require("../db");
const { JWT_SECRET } = require("../config");

const router = Router();
const jwt = require("jsonwebtoken");


// User Signup
router.post('/signup', async (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    await User.create({
        username: username,
        password: password
    });

    res.json({
        message: 'User created successfully'
    });
});


// User Signin
router.post('/signin', async (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    const user = await User.findOne({
        username,
        password
    });

    if (user) {

        const token = jwt.sign({
            username
        }, JWT_SECRET);

        res.json({
            token
        });

    } else {

        res.status(403).json({
            message: "Incorrect username or password"
        });

    }
});


// Get All Courses
router.get('/courses', userMiddleware, async (req, res) => {

    const courses = await Course.find({});

    res.json({
        courses
    });

});


// Purchase Course
router.post('/courses/:courseId', userMiddleware, async (req, res) => {

    const courseId = req.params.courseId;
    const username = req.username;
ers.username;

    await User.updateOne(
        { username },
        {
            "$push": {
                purchasedCourses: courseId
            }
        }
    );

    res.json({
        message: "Course purchased successfully"
    });

});


// Get Purchased Courses
router.get('/purchasedCourses', userMiddleware, async (req, res) => {

    const username = req.username;
ers.username;

    const user = await User.findOne({
        username
    });

    const courses = await Course.find({
        _id: {
            "$in": user.purchasedCourses
        }
    });

    res.json({
        purchasedCourses: courses
    });

});

module.exports = router;