import mongoose from "mongoose";

export const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI,{
            dbName: "spend_wise_db",
        });
        console.log("Connected to MongoDB");
    }catch(error){
        console.error("Database connection failed:", error.message);
        throw error;
    }
}