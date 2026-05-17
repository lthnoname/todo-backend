import mongoose from 'mongoose';

const connectDB = async () =>{
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MONGODB kết nối thành công: ${conn.connection.host}`);
    }catch(error){
        console.log(`Lỗi kết nối MongoDB: ${error.message}`);
        process.exit(1);
    }
}

export default connectDB;