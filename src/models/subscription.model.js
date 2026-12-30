import mongoose, {Schema} from "mongoose";

const subscriptionSchema = new Schema(
    {
        subscriber: {                //Purpose: Subscribe or unsubscribe a user from another user's channel.
            type: Schema.Types.ObjectId, //one who is subscribing & user 
            ref: "User"
        },
        channel: {
            type: Schema.Types.ObjectId, // one who is scribed & user
            ref: "User"
        },

    },{
        timestamps: true
    }
)

export const Subscription = mongoose.model("Subscription", subscriptionSchema)