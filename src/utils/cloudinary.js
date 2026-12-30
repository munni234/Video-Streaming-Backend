import fs from "fs";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import { ApiError } from "./apierror.js";

dotenv.config()
cloudinary.config(
    {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    }
)

console.log(
    "API Secret Loaded:",
    Boolean(process.env.CLOUDINARY_API_SECRET)
)

const uploadOnCloudinary = async function(localpath) {
    try{
        if(!localpath) return null;
        const response = await cloudinary.uploader.upload(
            localpath,
            {
                resource_type: "auto"
            }
        )

        fs.unlinkSync(localpath)
        return response;

    } catch(error) {

     fs.unlinkSync(localpath)
     console.log("file is failed to successfully upload on cloudinay", error)
     
    }
}

const deleteOnCloudinary = async function(publicId) {
    try {
 if(!publicId) {
     throw new ApiError( 500, "For deleting file on cloudinary its publicID is missin" )
  }

    const result =  await cloudinary.uploader.destroy(publicId,
     {
        resource_type: "image"
     });
     console.log(result)
     
     return result
     

    } catch(error) {
   throw new ApiError(500, error)
    }
}

export  {uploadOnCloudinary,
         deleteOnCloudinary,
}