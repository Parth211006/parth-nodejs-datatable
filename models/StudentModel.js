import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name:String,
    email:String,
    password:String,
})

const student = mongoose.model('student',studentSchema);

export default student;