import mongoose, {Schema} from "mongoose";

const CommentSchema = new Schema({
    content: {
        type: String,     //text
        required: true
    } ,
    video: {
        type: Schema.Types.ObjectId,
        ref: "Video"
    } ,
    DoneBy: {
        type: Schema.Types.ObjectId,
        ref: "User"
    } 
}, {
    timeStamps: true
})

export const Comment = model("Comment", CommentSchema)