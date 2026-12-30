import { asyncHandler } from "../utils/asyncHandler";
import { Video } from "../models/video.model";
import { isValidObjectId } from "mongoose";
import { ApiError } from "../utils/apierror";

// 1. req.user._id validate match with video owner 
// step: get userid

const ownershipofVideo = asyncHandler(
    async(req, _) => {

      const owner = req.user._id
      const {videoId} = req.params

      if(!isValidObjectId(videoId)) {
        throw new ApiError(400, "Invalid video id")
      }
     
     const findVideo = await Video.findById(videoId)
      
      if (!findVideo) {
        throw new ApiError(404, "Video not found")
    }

   const validateOwner = await owner.equals(findVideo.owner)

    if (!validateOwner) {
        throw new ApiError(404, "User is not authorized to modify video details")
    }

    req.verifiedOwner = validateOwner
    
    });

    export {
        ownershipofVideo
    }

// in params videosId 

// serch that video populate owner filed
// get userid then match that userid === req.user   

// MATCH then manipulate it 
// save that user in req. 