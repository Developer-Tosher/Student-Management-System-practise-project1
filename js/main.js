"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const student_1 = require("./student");
const operations_1 = require("./operations");
const statistics_1 = require("./statistics");
const storage_1 = require("./storage");
//student array
const students = [];
//create student object
const student1 = new student_1.Student(1, 'John Doe', 27, 'john@gmail.com', 'computer', 3.5);
const student2 = new student_1.Student(2, 'Alex', 30, 'alex@gmail.com', 'civil', 3.25);
const student3 = new student_1.Student(3, 'Alex', 30, 'alex@gmail.com', 'civil', 3.75);
// console.log(student1, student2);
// students.push(student1, student2);
(0, operations_1.addStudent)(students, student1);
(0, operations_1.addStudent)(students, student2);
(0, operations_1.addStudent)(students, student3);
console.log("\n===== STUDENT LIST =====");
(0, operations_1.viewStudent)(students);
(0, operations_1.updateStudent)(students, 2, 'David', 24, 'david@gmail.com', 'civil', 3.5);
(0, operations_1.viewStudent)(students);
// deleteStudent(students, 1);
(0, operations_1.viewStudent)(students);
(0, operations_1.searchStudent)(students, 1, 'John Doe');
// Display Array
// console.log(students);
(0, statistics_1.calculateAverageResult)(students);
(0, statistics_1.countStudentDepartment)(students);
(0, storage_1.saveStudentsToFile)(students);
//# sourceMappingURL=main.js.map