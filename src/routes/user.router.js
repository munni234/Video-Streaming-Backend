import { Router } from "express"; 
import
  { registerUser ,
     loginUser ,
      logoutUser, 
      refreshAccessToken,
    changeCurrentPassword,
    updateAccountDetails,
    getCurrentUser,
    updateUserAvatar,
    getChannelUserProfile
} from "../controller/user.controller.js";

import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";


const router = Router()


router.route("/register").post(upload.fields([
    {
        name: "avatar",
        maxCount: 1
    },
     {
        name: "coverImage",
        maxCount: 1
    }
]),registerUser)

router.route("/login").post(loginUser)

//secured routes
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/refresh-token").get(refreshAccessToken)
router.route("/changepassword").post(verifyJWT, changeCurrentPassword)
router.route("/getCurrentUser").get(verifyJWT, getCurrentUser)
router.route("/updateAvatar").patch(verifyJWT, upload.single("avatar"), updateUserAvatar)
router.route("/updateAccountDetails").post(verifyJWT, updateAccountDetails)
router.route("/c/:username").get(verifyJWT, getChannelUserProfile)
router.route("/refreshToken").post(verifyJWT, refreshAccessToken)
export default router