import mongoose from "mongoose";
import {config} from "dotenv";


config()

export async function connectDB(){

    try {
        const mongoUri = process.env.MONGO_URI
        if(!mongoUri){
            throw new Error('MONGO_URI is required')
        }

        const connect = await mongoose.connect(mongoUri)
        console.log('MongoDb connected', connect.connection.host)
    } catch (error) {
        console.log('MongoDb connection error:', error.message)
        process.exit(1)
        // 1 means error and 0 means succesfull
    }

}