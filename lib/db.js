import mongoose from "mongoose"

export async function connectDB(params) {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("🟩 DB Connect Successfully...");
        
    } catch (error) {
        
    }
}