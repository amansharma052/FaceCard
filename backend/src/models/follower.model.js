const mongoose =require("mongoose")

const followerSchema = new mongoose.Schema({
    follower:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:[true,"Follower is required"]
    },
    following:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:[true,"Following is required"]
    }
},{
    timestamps:true
})
const followerModel =mongoose.model("Follower",followerSchema  )   
module.exports = followerModel