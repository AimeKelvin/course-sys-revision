import mongoose from "mongoose"

let connectDB = async () =>{
  let  result = await mongoose.connect(process.env.MONGO_URI)
    if (result) console.log("DB connected succesfully")
}

export default connectDB