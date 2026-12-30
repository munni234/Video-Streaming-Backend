import mongoose, {Schema} from "mongoose";

const playlistSchema = new Schema({
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
   
   playlist : [
         {
          type: Schema.Types.ObjectId,
          ref: "Video"
         }
   ],

   owner: {
      type: Schema.Types.ObjectId,
      ref: "User"
   },

   title: {
    type: String,
    required: true
   },
   
   description: {
     type: String,
    required: true
   }

})

export const Playlist = mongoose.model("Playlist", playlistSchema)