const cloudinary=require('../config/cloudinary')
const uploadCloudinary=async(req,res,next)=>{
    try{
        if(!req.file){
            return res.status(400).json({msg:"Please select file"})
        }
        const result=await new Promise((resolve,reject)=>{
            const stream=cloudinary.uploader.upload_stream({
                folder:"task-management"
            },(error,result)=>{
                if(error){
                    return reject(error)
                }
                resolve(result)
            }
        )
        stream.end(req.file.buffer)
        })
        res.status(200).json({
            msg:"file uploaded successfully",
            imageUrl: result.secure_url,
            publicId: result.public_id
        })
    }catch(error){
        next(error)
    }
}
module.exports={uploadCloudinary}
