
import mongoose from "mongoose";


const connectDB = async () => {
    try {

        // conect with URI from env variable 
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected:${conn.connection.host}`);



    }
    catch (error) {
        console.error("Database connection failed:", error.message);

        //exit if connection fails 
        process.exit(1);

    }
};


export default connectDB;

