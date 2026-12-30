import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors(
   {
     origin: process.env.CORS_ORIGIN,
     Credentials: true
}
))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(cookieParser())
app.use(express.static("public"))

//routes import 
import userRouter from "./routes/user.router.js"
import subscriptionRouter from "./routes/subscription.route.js"
import videoRoute from "./routes/video.route.js"
app.use("/api/v1/users", userRouter)
app.use("/api/v1/subscriptions", subscriptionRouter)
app.use("/api/v1/videos", videoRoute)
//http://localhost:8000/api/v1/subscription//toggle-subscription
export {app}