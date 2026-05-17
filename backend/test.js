import mongoose from "mongoose";

const uri = "mongodb+srv://myuserxyz:Test1234@cluster0.fj0im.mongodb.net/myapp?retryWrites=true&w=majority";

async function testConnection() {
    try {
        await mongoose.connect(uri);
        console.log("MongoDB Connection Successful");
        process.exit(0);
    } catch (err) {
        console.error("Connection Failed:", err.message);
        process.exit(1);
    }
}

testConnection();