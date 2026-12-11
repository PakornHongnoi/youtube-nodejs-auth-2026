const jwt = require("jsonwebtoken")

const authMiddleware = (req,res,next) => {
    // console.log("auth middleware is called")

    const authHeader = req.get("Authorization");
    // const authHeader = req.headers["authorization"]; 
    console.log(authHeader);
    const token = authHeader && authHeader.split(" ")[1]

    if(!token){
        return res.status(401).json({
            success : false,
            message : "Access denide. No token provide"
        })
    }

    //decode this token
    try{    
        const decodeTokenInfo = jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log(decodeTokenInfo)

        req.userInfo = decodeTokenInfo;
        next();
        
    }catch(e){
        return res.status(500).json({
            success : false,
            message : "Access denide. No token provide"
        })
    }

   
}

module.exports = authMiddleware;