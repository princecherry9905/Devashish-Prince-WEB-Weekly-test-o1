const students = require("../model/students.js");
const log = require("../utils/logger");

exports.getAllStudents = async(req,res) =>{
    try{
        const student_d = await students.find();
        log("Viewed all students");

        res.render("index",{student_d});
    }
    catch(error){
        res.status(500).send(error.message);
    }
};

exports.addStudentForm = (req,res) =>{
    log("Opened add student form");

    res.render("add");
};

exports.addStudent = async(req,res) =>{
    try{
        await students.create(req.body);
        res.redirect("/");
    }
    catch(error){
        res.status(500).send(error.message);
    }
};

exports.editStudentsForm = async(req,res) =>{
    try{
        const  student = await students.findById(req.params.id);
        res.render("edit",{student});
        
    }
    catch(error){
        res.status(500).send(error.message);
    }
};

exports.updateStudents = async(req,res) =>{
    try{
       await students.findByIdAndUpdate(req.params.id, req.body);
       res.redirect("/");
        
    }
    catch(error){
        res.status(500).send(error.message);
    }
};

exports.deleteStudents = async(req,res) =>{
    try{
       await students.findByIdAndDelete(req.params.id);
       res.redirect("/");
        
    }
    catch(error){
        res.status(500).send(error.message);
    }
};
