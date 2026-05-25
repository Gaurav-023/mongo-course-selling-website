//Creating User Middleware Using JWT Authenticated

const { JWT_SECRET } = require("../config");
const jwt = require("jsonwebtoken");

try{


function useMiddleware(req, res, next) {
    const token = req.headers.authorization;
    const words = token.split(" ");
    const jwtToken = words[1];
    const decodedValue = jwt.verify(jwtToken, JWT_SECRET);

    if(decodedValue.username) {
        req.username = decodedValue.username;
        req.randomData = "Random Words";
        next();

    } else {
        res.status(403).json({
            msg: " You are not Authenticated"
        })
    }
}
}
catch(e){
            res.status(403).json({ msg: "You are not Authenticated" })

}

module.exports = useMiddleware;