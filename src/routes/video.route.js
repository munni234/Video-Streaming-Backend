import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
    uploadVideo, 
    getVideoById, 
    togglepublishVideo,
     updateVideos,
     getAllvideo,
     deleteVideos
    } from "../controller/video.controller.js";
import { uploadVideoFile } from "../middlewares/multer.middleware.js";
const router = Router()

router.use(verifyJWT)

router.route("/upload-video")
.post(uploadVideoFile.single("videoFile"),uploadVideo)

router.route("/videoId/:videoId")
.post(getVideoById)

router.route("/getUserAllId")
.post(getAllvideo)

router.route("/updateVideo/:videoId") //
.post(uploadVideoFile.single("videoFile"), updateVideos)

router.route("/:publishVideoId")
.post(togglepublishVideo)


router.route("/updateVideo/:videoId")
.post(updateVideos)

router.route("/deleteVideo/:videoId")
.post(deleteVideos)

export default router