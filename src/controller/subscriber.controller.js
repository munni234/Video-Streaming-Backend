import { asyncHandler } from "../utils/asyncHandler.js";  
import { ApiError } from "../utils/apierror.js";   
import { ApiResponse } from "../utils/apiresponse.js";  
import { Subscription } from "../models/subscription.model.js";   
import { User } from "../models/users.model.js";
import { isValidObjectId } from "mongoose";

const toggleSubscription = asyncHandler(

      async(req, res) => {
         const {channelId} = req.params

       console.log(typeof(channelId), "ee")
        if (!isValidObjectId(channelId)) {
        throw new ApiError(400, "Invalid channel ID")
        } 

        console.log(typeof(channelId))
        // get authenticated user ID
        const subscribers = req.user?._id
       
         if(!subscribers) {
         throw new ApiError(401, "unauthenticated request")
         }
 
       // Find whether the channel exists
       const channel = await User.findById(channelId)
       if(!channel) {
        throw new ApiError(404, "Channel NOT FOUND")
       }

      //prevent subscribing to own channel
      if(subscribers.equals(channel._id)) {
        throw new ApiError(
          400, "you cannot subscribe to your channel"
        );
      }

        // check whether subscription already exitss
       const existingUser = await Subscription.findOne({
            channel: channelId,
            subscriber: subscribers
        })

        if(!existingUser) {           

           const subscription = await Subscription.create(
           { 
            subscriber: subscribers,
            channel: channelId
          }
           )

           return res.status(200)
           .json(
            new ApiResponse(
                200, {isSubscribed: true, subscription}, 
                "channel subscribe successfully"
            )
           )
        } else {
          
         await Subscription.findByIdAndDelete(existingUser._id) //deleted if its already subscribed

          return res.status(200)
          .json(
            new ApiResponse(
                200, {isSubscribed: false},
                "Existed subscription deleted"
            )
          )
        }

    }
)

const getUserChannerlSubscribers = asyncHandler(
    async(req, res) => {

      const {channelId} =  req.params
    // get all user who subscribed to particular channel
   
     if(!isValidObjectId(channelId)) {
      throw new ApiError(400, "Invalid ID")
     }


    const channelexit = await Subscription.find({
        channel: channelId
    })
  
    if(!channelexit) {
        throw new ApiError(400, "channel not exist")
    }
    
     const totalSubscriber =  await Subscription.countDocuments({
        channel: channelId
      })

      if(!totalSubscriber) {
        throw new ApiResponse(200, "No subscriber Found")
      }
     return res.status(200)
     .json(
        new ApiResponse(200, {totalSubscriber}, "fetch total subscriber succesfully")
     )

    // getuserChannelsubscribbers  to find subscribedTo  channel 
     
    }
)

const getUserSubscribedTo =  asyncHandler(
    async(req, res) => {

   const user = req.user?._id

   if(!user) {
    throw new ApiError(401, "unauthenticated request")
   }
 
   if(!isValidObjectId(user)) {
    throw new ApiError(400, "channel not found")
   }
 
   // find subscriptions
 const subscriptions =  await Subscription.find({
    subscriber: user
  }).populate("channel", "username fullName ")

  if(!subscriptions) {
    new ApiResponse(404, "No subscriptions found")
  }

  return res.status(200)
  .json
  (new ApiResponse(200, {subscriptions}, "subscriptions fetched successfully")
  )}
)
 
export {
    toggleSubscription, 
    getUserChannerlSubscribers,
    getUserSubscribedTo
}

