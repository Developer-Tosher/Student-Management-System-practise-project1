"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addStudent = addStudent;
function addStudent(students, newStudent) {
    const existingStudent = students.find(student => student.id === newStudent.id);
    if (existingStudent) {
        console.log('error- student is already exists.');
    }
    else {
        students.push(newStudent);
        console.log(`student added successfully.`);
    }
}
