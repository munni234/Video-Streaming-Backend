import { asyncHandler } from "../utils/asyncHandler.js";  
import JWT from "jsonwebtoken";  
import { User } from "../models/users.model.js";  
import { ApiError } from "../utils/apierror.js";  

export const verifyJWT = asyncHandler( async(req, _, next) => {
   try {
     const token = 
     req.cookies?.accessToken ||   
     req.header("Authorization")?.
     replace("Bearer ", "")
     
     console.log( "verifytoken",token)
     if(!token) {
      throw new ApiError(401, "Unauthorized request")
     }
 
    const decodedToken = JWT.verify(token, process.env.ACCESS_TOKEN_SECRET)  
    const user =  await User.findById(decodedToken?._id).
    select("-password -refreshToken")
   
   if (!user) {
   throw new ApiError(401, "Invalid Access Token")
   }
   req.user = user;
  next()
   console.log(user, "auth midd")
   
   } catch (error) {
     throw new ApiError( 401, error?.message || "Invalid access token" )
   }

} )

