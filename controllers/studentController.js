const Student = require('../models/studentModel');
const pool = require('../config/db');


exports.getStudents = async (req, res) => {
    const [Students] = await pool.query("SELECT * FROM students");
    res.status(200).json(Students);
};

exports.getStudentByID = async (req, res) => {
    try {
        const [student] = await pool.query("SELECT * FROM students WHERE id = ?", [req.params.id]);
        if (student.length === 0)
            return res.status(404).json({
                message: "student not found"
            });
        res.json(student[0]);
    }
    catch {
        res.status(400).json({
            message: "Invalid ID get"
        });
    }
};

exports.addStudent = async (req, res) => {
    try {
        const { name, email, course, fees } = req.body;
        // const student = new Student({
        //     name,
        //     email,
        //     course,
        //     fees
        // });
        // await student.save();
        // res.status(200).json(student);
        await pool.query("INSERT INTO students (name, email, course, fees) VALUES (?,?,?,?)", [name, email, course, fees])
        res.status(200).json({ message: "Student Added" });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }


}
exports.updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, course, fees } = req.body;
        const [result] = await pool.query(
            "UPDATE students SET name=?,email=?,course=?,fees=? WHERE id=?",
            [name, email, course, fees, id]
        );
        if (result.affectedRows === 0)
            return res.status(404).json({ message: "Student not found" });
        res.json("Student Updated")

        // const updatedStudent = await Student.findByIdAndUpdate(
        //     id,
        //     { name, email, course, fees },
        //     { new: true, runValidators: true }
        // );

        // if (!updatedStudent) {
        //     return res.status(404).json({ message: "Student not found" });
        // }

        // res.json(updatedStudent);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const [result] = await pool.query("DELETE FROM students WHERE id=?", [req.params.id]);
        if (result.affectedRows === 0) 
            return res.status(404).json
        ({
           message: "Student not found" 
        });
        res.json
        ({ message: "Deleted successfully" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// const student = await Student.findByIdAndDelete(id);
// if (!student)
//     return res.status(404).json({ message: "Not Found ID" })
// res.json({ message: "Deleted" });


