import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
     toggleSubscription,
     getUserSubscribedTo,
     getUserChannerlSubscribers
 } from "../controller/subscriber.controller.js";

const router = Router()

router.use(verifyJWT)
router.route("/c/:channelId").post(toggleSubscription)
router.route("/getSubscriber/:channelId").post(getUserChannerlSubscribers)
router.route("/getSubscribedTo/:channelId").post(getUserSubscribedTo)


export default router

