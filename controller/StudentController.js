import { validationResult } from "express-validator";
import student from "../models/StudentModel.js";

const studentController ={
    async getAllstudent(req,res){
        try {
            const search = req.query.search || '';
            const sort = req.query.sort || '';
            const page = req.query.page || 1;
            const limit = req.query.limit || 5;
            const skip = (page-1) * limit;

            let sortval = 1;
            if( sort == 'd' || sort == 'D'){
                sortval = -1;
            }

            const data = await student.find({name :{$regex : search, $options :'i'}})
             .sort({name : 1})
             .limit(limit)
             .skip(skip);


            
            return res.status(200).json({message : "student data get successfully",data})
        } catch (error) {
            return res.status(400).json({message:error.message})
        }
    },

    async createStudent(req,res){
        try {

            const error = validationResult(req);
            if(error.array().length !=0){
                return res.json(error.array());
            }

            const data = await  student.create(req.body);
            return res.status(201).json({message : "student create successfully",data})
        } catch (error) {
            return res.message(400).json({message:error.message})
        }
    },
        async deleteStudent(req,res){
        try {
            const data = await  student.findByIdAndDelete(Id,req.body);
            return res.status(201).json({message : "student delete successfully..",data:{}})
        } catch (error) {
            return res.message(400).json({message:error.message})
        }
    },
     async updateStudent(req,res){
        try {
            let {id}=req.params;
            const data = await  Student.findByIdAndUpdate(id,req.body);
            return res.status(201).json({message : "student create successfully",data:{}})
        } catch (error) {
            return res.status(400).json({message:"something wrong."});
        }
    },
    async changeStudent(req,res){
        try {
            let {id}= req.params;
            let data = await  Student.findOneAndReplace({_id:id},req.body);
            return res.status(201).json({message : "student create successfully",data:{}})
        } catch (error) {
            return res.message(400).json({message:error.message})
        }
    },

};

export default studentController;