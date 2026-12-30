import dotenv from "dotenv";
import connectDB from "./db/index.js";
import { app } from "./app.js";
import dns from 'node:dns'; 

dotenv.config()
dns.setServers(['8.8.8.8', '1.1.1.1']); 

connectDB()
.then(() => {
  try{
    app.listen(process.env.PORT|| 7000 , () => {
    console.log("server is running on ", process.env.PORT)
    } )
  } catch(error) {
      app.on("error", () => {
        console.log("app is not listening", error)
        throw new error
      })
  }
} )
.catch((error) => {
   console.log("connection failed", error)
} )