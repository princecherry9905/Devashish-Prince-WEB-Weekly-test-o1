const express = require("express");

const {
    getAllStudents,
    addStudentForm,
    addStudent,
    editStudentsForm,
    updateStudents,
    deleteStudents,
} = require("../controllers/studentControllers.js")

const router = express.Router();

router.get("/",getAllStudents)

router.get("/add",addStudentForm)
router.post("/add",addStudent)

router.get("/edit/:id",editStudentsForm)
router.post("/edit/:id",updateStudents)

router.get("/delete/:id",deleteStudents)

module.exports = router;
