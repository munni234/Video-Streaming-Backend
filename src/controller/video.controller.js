import { ApiError } from "../utils/apierror.js"; 
import { asyncHandler } from "../utils/asyncHandler.js"; 
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { Video } from "../models/video.model.js";
import { ApiResponse } from "../utils/apiresponse.js";
import mongoose, { isValidObjectId } from "mongoose";

const uploadVideo = asyncHandler( async(req, res) => {

   const user = req.user._id
   const {title, description} =  req.body

   const localVideoFilePath = req.file["path"]
   console.log(localVideoFilePath, "ff")

   if(!localVideoFilePath) {
     throw new ApiError(500, "failed to upload through multer")
   }

   const uploadVideoOnCloudinary = await uploadOnCloudinary(localVideoFilePath)

   if(!uploadVideoOnCloudinary) {
      throw new ApiError(500, "failed to upload on cloudinary")
   }
  
   console.log(uploadVideoOnCloudinary)
  const duration = uploadVideoOnCloudinary.duration

 const uploadedVideo = await Video.create({
   videofile: uploadVideoOnCloudinary?.url || "",
   title,
   description,
   views: 0,
   duration,
   ispublished: false,
   owner: user
  })

  console.log("uploadedvideodata", uploadedVideo)

   if(!uploadVideo) {
      throw new ApiError(500, "Server failed to upload video")
   }

   return res.status(200)
   .json(
      new ApiResponse(
         {uploadedVideo},
         "video uploaded successfully"
      )
   )
   //  get video local link 
   // verifyJWT
   // upload on local
   // upload on cloudinary
   // create video object in db
   // 

   // ===============================


   // VIDEO SUB-CONTROLLERS
} )  //t


const getAllvideo = asyncHandler(
   async(req, res) => {
     const {
      page = 1, 
      limit = 10,
      userId
         } = req.query;

     // step 2: create aggregation pipeline

     const pipeline = [
      {
         $match: {
            isPublished: true,
            owner: new mongoose.Types.ObjectId(userId)
         },
      },
      {
      $sort: {
            createdAt: -1
         }
      }
     ];

     // step 3 : set pagination options 
     const options = {
      page: Number(page),
      limit: Number(limit)
     }

     //step 4: Execute pagination 
      const videos = await Video.aggregatePaginate(
         Video.aggregate(pipeline),
         options
      )

      return res.status(200)
      .json(
         new ApiResponse(
            200,
            {videos},
            "Fetched all videos successfully"
         )
      )
   }
) //t

// ownershipofVideo middleware
const togglepublishVideo = asyncHandler( 
   async(req, res) => {
      console.log("start")
      const {publishVideoId} = req.params

      console.log(publishVideoId, "vv")
      if(!isValidObjectId(publishVideoId)) {
         throw new ApiError(400, "Invalid video id")
      }

   const findvideo = await Video.findById(publishVideoId)

     findvideo.isPublished = !findvideo.isPublished;

     await findvideo.save()

     return res.status(200)
    .json(
      new ApiResponse(
         200, 
         {findvideo},
         "video publish successfully"
      )
    ) 
   
// togglepublishstatus
   }
)  //t

const getVideoById = asyncHandler(
   async(req, res) => {
   // get video id to find 
   const {videoId} = req.params;

   // validate is the object id 
   if(!isValidObjectId(videoId)) {
      throw new ApiError(400, "Invalid video id")
   }
   
   // find video in database
   const video =  await Video.findOneAndUpdate(
      { _id: videoId,
      isPublished: true,},
      {
         $inc: {
            views: 1
         }
      },
      {
         new: true
      }
   );

   if(!video) {
      throw new ApiError(404, "video not found")
   }

   return res.status(200)
   .json(
      new ApiResponse(
         200,
         {video},
         "video fetch successfully"
      )
   )
   }
) //t


// ownershipofVideo middleware
const updateVideos = asyncHandler(
   async(req, res) => {
   const {title, description} = req.body
   const {videoId} = req.params

   if( [title, description].some( (field) => {field?.trim() === ""} ) ) {
        throw new ApiError(
         400, "All fields are required"
        )
   }
   const localVideoFilePath = req.file["path"]
   console.log(localVideoFilePath, "ff")

   if(!localVideoFilePath) {
     throw new ApiError(500, "failed to upload through multer")
   }

   const uploadVideoOnCloudinary = await uploadOnCloudinary(localVideoFilePath)

   if(!uploadVideoOnCloudinary) {
      throw new ApiError(500, "failed to upload on cloudinary")
   }
  
   console.log(uploadVideoOnCloudinary)
  const duration = uploadVideoOnCloudinary.duration

  const updatedVideo = await Video.findOneAndUpdate(
        {
          _id: videoId,
          owner: req.user._id
        },
        {
          $set: {
         title,
         description,
         duration,
         videofile: uploadVideoOnCloudinary.url || "",
          }
        },
        {
        new: true,
        runValidators: true
        }
   )

   if(!updatedVideo)  {
   throw new ApiError(400, "DBS failed to update data")
}

return res.status(200)
.json(
    new ApiResponse(
      200,
      {updatedVideo},
      "video update successfully"
    )
)

}



)  //t


const deleteVideos = asyncHandler(
   async(req, res) => {
    const {videoId} = req.params

    if(!isValidObjectId(videoId)) {
      throw new ApiError("Invalid object id")
    }

   const deletedVideo = await Video.findOneAndDelete({
      _id:videoId
   })

   return res.status(200)
   .json(
      new ApiResponse(
         200,
         {deletedVideo},
         "video deleted successfully"
      )
   )
   }
) //t

//video subcontroller



// 1. Video Display
// Get all videos (home page)

// 2. Get Video by Video ID
// Get a single video using videoId

// 3. Get Videos by User ID
// Get all videos uploaded by a specific user

// 4. Get Videos by User ID (JWT Protected)
// Get videos belonging to the authenticated user
// verifyJWT middleware required

// 5. Upload Video
// Upload a new video to Cloudinary

// 6. Update Video
// Update video details (title, description, thumbnail)

// 7. Delete Video
// Delete a video (owner authorization required)

// 8. Publish / Unpublish Video
// Change video visibility status

// 9. Toggle Publish Status
// Toggle isPublished true/false

// 10. Increment Video Views
// Increase video view count

// 11. Search Videos
// Search videos by title or description

// 12. Get Trending Videos
// Retrieve videos sorted by views

// 13. Get Latest Videos
// Retrieve recently uploaded videos


//req.query   userid
//req.user  url 
export {
   uploadVideo,  //tested
   getAllvideo, 
   togglepublishVideo,  //tested
   getVideoById,  //tested 
   updateVideos,  
   deleteVideos,
}