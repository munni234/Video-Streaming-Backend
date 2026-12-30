// const asyncHandler = (fn) => async(req, res, next) => {
//     try{
//       await fn(req, res,next)
//     } catch(error) {
//          res.status(error.code || 500).json({
//             success:false,
//             message: error.message
//          })
//     }
// }

// const asyncHandler = (fn) => (req, res, next) => {
//        Promise
//        .resolve()
//        .reject()
// }

const asyncHandler = (rehandler) => {
      return (req,res, next) => {
     Promise.resolve(rehandler(req,res, next)).catch(next)
     }
}

export {asyncHandler}