import {asyncHandler} from "../utils/asyncHandler.js";     
import { ApiError } from "../utils/apierror.js";     
import { User } from "../models/users.model.js";    
import bcrypt from "bcrypt";  
import {uploadOnCloudinary, deleteOnCloudinary}  from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/apiresponse.js";
import jwt from "jsonwebtoken";
import { Subscription } from "../models/subscription.model.js";

const registerUser = asyncHandler( async(req, res) => {

      const {username, fullName, email, password} = req.body
       
      if([username, fullName, email, password].some( (field) =>  field?.trim() === ""
       ))  {
        throw new ApiError(400, "All fields are required")
       }

      if(!email || !email.includes("@")) {
       throw new ApiError(400, "Invalid email");
      }

     const validUser = await User.findOne({
        $or: [{username}, {email}]
      }) 

      if(validUser) {
       throw new ApiError(409, "User already exits")
    }
 
   const localpathAvatar =  req.files?.avatar[0]?.path 
   const localCoverImagePath = req.files?.coverImage[0]?.path   
    
   
   if(!localpathAvatar) {
      throw new ApiError(400, "avatar file is missiong")
   }

  const avatar = await uploadOnCloudinary(localpathAvatar)

  const coverImage = await uploadOnCloudinary(localCoverImagePath)

   
   const avatarPublicId =  avatar.public_id
   const coverImagePublicId = coverImage.public_id

   
  if(!(avatar || coverImage)) {
       throw new ApiError(400, "Avatar file is missing")
  }  

  const hashedPassword = await bcrypt.hash(password, 3)

 const user = await User.create({
   fullName,
   avatar: avatar.url,
   coverImage: coverImage?.url || " ",
   password: hashedPassword,
   avatarpublicID: avatarPublicId,
   coverImagepublicId: coverImagePublicId,
   email,
   username
  })

const createdUser = await User.findById(user._id).select("-password -refreshToken -publicID")

if(!createdUser) {
   throw new ApiError(501, "Server failed to register user")
}

return res.status(201).json(
   new ApiResponse(200), createdUser, "user registered successfully"
)
})


const loginUser = asyncHandler( async(req, res) => {
   const {username, email, password} = req.body

    if(!(username || email)) {
     throw new ApiError(400, "username or email is not valid")
   }
 console.log(username)
  const user = await User.findOne({$or:[
      {username},
      {email}
   ]})

   if (!user) {
    throw new ApiError(404, "User not found")
}
  

   const validpassword = await user.isPasswordCorrect(password)
   console.log(typeof(validpassword), "vv")
   if(!validpassword) {
      throw new ApiError(404, "Invalid username or user not found")
   }

   const {accessToken, refreshToken} = await generateAccessAndRefreshToken(user._id)
   const loggedInUser = await User.findById(user._id).select("-password -refreshToken -publicID")
   console.log(accessToken, "loginroute")

   const options = {
      httpOnly: true,
      secure: false
   }
     return res.status(200)
   .cookie("accessToken", accessToken, options)
   .cookie("refreshToken", refreshToken, options)
   .json(
      new ApiResponse(200, {
         user:loggedInUser, 
         accessToken,
         refreshToken
      } , "user login successfully")
   )
})

const logoutUser = asyncHandler( async(req, res) => {
   const u =  await User.findByIdAndUpdate(
      req.user._id,
      {
         $unset: {
            refreshToken: 1
         }
      },
      {
         new: true
      }
    )

    console.log("logout fn", u)
    const options = {
      httpOnly: true,
      secure: false,
      samSite: "lax"
    }

    return res.status(200)
    .clearCookie("accessToken", options )
    .clearCookie("refreshToken", options )
    .json(
      new ApiResponse(200 , {}, "User logged out successfully")
    )

})

const generateAccessAndRefreshToken = async (userId) => {
    try {
        const user = await User.findById(userId)
        console.log(user, "AART")
        const accessToken = await user.generateAccessToken()
        const refreshToken = await user.generateRefreshToken()

        user.refreshToken = refreshToken
        console.log(accessToken, "genfn")
        console.log(refreshToken)
        await user.save({ validateBeforeSave: false })

        return {accessToken, refreshToken}


    } catch (error) {
        throw new ApiError(500, "Something went wrong while generating referesh and access token")
    }
}

const refreshAccessToken = asyncHandler( async(req,res) => {
    const incomingRefreshToken = req.cookies?.refreshToken || req.body?.refreshToken


    if(!incomingRefreshToken) {
      throw new ApiError(401, "unauthorized request")
    }

    console.log(incomingRefreshToken, "iii")

    const decoodedToken = jwt.verify(incomingRefreshToken,
      process.env.REFRESH_TOKEN_SECRET
    )

    console.log(Boolean(process.env.REFRESH_TOKEN_SECRET))

    const user = await User.findById(decoodedToken?._id)
   console.log(user, "uu")
    if(!user) {
      throw new ApiError(401, "Invalid refresh token")
    }
  
     if (incomingRefreshToken !== user?.refreshToken) {
      throw new ApiError(401, "Refresh token expired or used ")

     }


    const options = {
      httpOnly: true,
      secure: false
    }

  const {accessToken , refreshToken} = await generateAccessAndRefreshToken(user._id)
  console.log(accessToken)
   return res.status(200)
   .cookie("accessToken", accessToken, options)
   .cookie("refreshToken", refreshToken, options)
  .json(
   new ApiResponse(
      200, {
         accessToken,
         refreshToken
      },
      "access token refreshed"
   )
  )

})

const changeCurrentPassword = asyncHandler(  async(req,
    res) => {
      const {oldPassword, newPassword} = req.body

      const user = await User.findById(req.user?._id)

      const validPassword =  await user.isPasswordCorrect(oldPassword)

     if(!validPassword) {
      throw new ApiError(401, "password is wrong")
     }

    const newHashedPassword = await bcrypt.hash(newPassword, 2)

    user.password = newHashedPassword

   await user.save({validateBeforeSave: false})

   return res.status(200).json(200, {}, "password changed sucessfully" )
})

const getCurrentUser = asyncHandler( async(req, res) => {
   return res.status(200).json(200, req.user, "current user fetched successfully")
})

const updateAccountDetails = asyncHandler(
   async(req,res) => {
      const {fullName, email} = req.body

   const user = await User.findByIdAndUpdate(req.user?._id,
      {
         $set: {
            fullName,
            email
         }
      },

      {new:true}

    ).select("-password ")

    return res.status(200)

    .json(
      new ApiResponse( 200, {user}, "user account detail updated successfully"
      ))
   }
)

const updateUserAvatar = asyncHandler(async (req, res) => {

    const avatarLocalPath = req.file?.path;

    if (!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is missing");
    }

    // 1. Get existing user
    const user = await User.findById(req.user?._id);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // 2. Save old public ID
    const oldAvatarPublicId = user.avatarpublicID;
     
    // 3. Upload new image
    const avatar = await uploadOnCloudinary(avatarLocalPath);

    if (!avatar?.url) {
        throw new ApiError(400, "Failed to upload avatar");
    }

    // 4. Update MongoDB with new image
    const updatedUser = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                avatar: avatar.url,
                avatarpublicID: avatar.public_id
            }
        },
        { new: true }
    ).select("-password");

    // 5. Delete previous image
    if (oldAvatarPublicId) {
        const deleteResponse = await deleteOnCloudinary(oldAvatarPublicId);

        console.log("Old image deletion:", deleteResponse);
    }

    return res.status(200).json(
        new ApiResponse(
            200,
            { user: updatedUser },
            "Avatar updated successfully"
        )
    );
});

const getChannelUserProfile = asyncHandler( async(req, res) => {
   const {username} = req.params

   if(!username?.trim()) {
      throw new ApiError(400, "username is missing")
   }
   const sub = await Subscription.find()
  console.log(sub)

 
  const channelsAndSubscriberCount = await User.aggregate([
   {
      $match: {
         username: username?.toLowerCase()
      }
   },
   {
      $lookup : {                   // find all subscribers
         from: "subscriptions",
         localField: "_id",
         foreignField: "channel",
         as: "Subscribers"
      }
   },
   {                               // find all subscriberTo document
      $lookup: {
         from: "subscriptions",
         localField: "_id",
         foreignField: "subscriber",
         as: "SubscriberTo"
      }
   },
   {
      $addFields: {
         subscribersCount: {
            $size: "$Subscribers"
         },
         channelSubscribesTo: {
            $size: "$SubscriberTo"
         },
         isSubscribed: {
            $cond: {
               if: {$in: [req.user?._id, "$Subscribers.subscriber"]},
               then: true,
               else: false
            }
         }
      }
   },
    {
      $project: {
         fullName: 1,
         username: 1,
         avatar: 1,
         coverImage: 1,
         subscribersCount: 1,
         channelSubscribesTo: 1,
         isSubscribed: 1,

      }
   }
  ])

 if(!channelsAndSubscriberCount?.length) {
   throw new ApiError(404, "channel does not exist")
 }
  console.log(channelsAndSubscriberCount[0])

  return res.status(200)
  .json(
   new ApiResponse(200, channelsAndSubscriberCount[0], "channel profile fetched successfully")
  )

} )

export  { 
   registerUser,   //tested
   loginUser,    //tested
   logoutUser,   //tested
   //untest
   refreshAccessToken,  //tested
   changeCurrentPassword,  //tested
   getCurrentUser,         
   updateAccountDetails,   //tested
   updateUserAvatar   ,  //tested
   getChannelUserProfile //tested
      //  udatecoverImage
 }