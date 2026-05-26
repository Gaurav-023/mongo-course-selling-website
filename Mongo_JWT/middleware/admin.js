//Creating Admin Middleware with JWT Authentications
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");

function adminMiddleware(req, res, next) {

    const token = req.headers.authorization;
const words = token.split(" "); // ["Bearer", " Token"]
const jwttoken = words[1]; // take token inputs

try{
const decodedValue = jwt.verify(jwttoken, JWT_SECRET);
if (decodedValue.username) {
    next();
}
else {
    res.status(403).json({
        msg: "You are not Authenticated"
    })
} 
}
catch(e) {
    res.json({
        msg: "Incorrect Inputs"
    })
}

};