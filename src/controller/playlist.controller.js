import { asyncHandler } from "../utils/asyncHandler";
import { ApiError } from "../utils/apierror.js";
import { ApiResponse } from "../utils/apiresponse.js";
import Playlist from "../models/playlist.model.js";

const createPlaylist = asyncHandler( async(req, res) => {
   const {name, description} = req.body;

   const user = req.user._id

   const playlist = await Playlist.create({
     name,
     description,
     videos: [],
     owner: user
   })

   return res
   .status(200)
   .json(
    new ApiResponse(200, playlist, "New playlist successfully created")
   )
} )

const addVideoToPlaylist = asyncHandler(
  async(req, res) => {
 
  }
)

const getUserPlaylist = asyncHandler(
  async(req, res) => {

  }
)
const getUserPlaylistbyId = asyncHandler(
  async(req, res) => {

  }
)

const removeVideoFromPlaylist = asyncHandler(
  async(req, res) => {

  }
)

const updatePlaylist = asyncHandler(
  async(req, res) => {

  }
)
// create playlist
// getuserplaylists
// getuserplaylistbyId
// addvideotoplaylist
// removevideoformPlaylist
// updateplaylist
// delteplaylist
// 