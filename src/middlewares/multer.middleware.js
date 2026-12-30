import multer from "multer";
import fs from "fs";
import path from "path";

const uploadPath = path.join(process.cwd(), "public", "temp");
fs.mkdirSync(uploadPath, {recursive: true})


const storage = multer.diskStorage({
  
    destination: function(_, file,cb) {
    cb(null, uploadPath)

    },

    filename: function(req, file, cb) {

     const uniqueName =
        crypto.randomUUID() +
        path.extname(file.originalname);

      cb(null, uniqueName)
    }
})

 const upload = multer({storage})

const videoStorage = multer.diskStorage({
  destination: function(req, file, cb) {
  cb(null, uploadPath)
  },
  filename: function(req, file, cb) {
   cb(null, file.originalname)
  }

})

const uploadVideoFile = multer({storage:videoStorage,
  limits: {   
     fileSize: 100 * 1024 * 1024
},
fileFilter: (req, file, cb) => {
     const allowedExtensions = [
            ".mp4",
            ".mkv",
            ".mov",
            ".avi",
            ".webm"
        ];
   
        const ext = path.extname(file.originalname).toLowerCase();
           if (allowedExtensions.includes(ext)) 
        {
          cb(null, true);
        } else {
          cb(new Error( "only video files are allowed"))
        }
}
})

export {
  upload, uploadVideoFile
}
