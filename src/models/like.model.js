import mongoose, { Schema } from "mongoose";  

const likeSchema = new Schema({

       video: {
        type: Schema.Types.ObjectId,
        ref: "Video"
       },

       likesCount: {
        type: Number,
        default: 0
       },

       comment: {
            type: Schema.Types.ObjectId,
            ref: "Comment"
         },

         likedBy: {
          type: Schema.Types.ObjectId,
          ref: "User"
         }
       
},{
  timestamps: true
});

export const like = mongoose.model("like", likeSchema);