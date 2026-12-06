import { Student } from './student';
import {addStudent, viewStudent, updateStudent, deleteStudent, searchStudent} from './operations';
import {calculateAverageResult, countStudentDepartment} from './statistics';
import {saveStudentsToFile} from './storage';

//student array
const students: Student[] = [];

//create student object
const student1 = new Student(
    1, 'John Doe', 27, 'john@gmail.com', 'computer', 3.5
);

const student2 = new Student(
    2, 'Alex', 30, 'alex@gmail.com', 'civil', 3.25
)
const student3 = new Student(
    3, 'Alex', 30, 'alex@gmail.com', 'civil', 3.75
)


// console.log(student1, student2);
// students.push(student1, student2);
addStudent(students, student1);
addStudent(students, student2);
addStudent(students, student3);

console.log("\n===== STUDENT LIST =====");

viewStudent(students);

updateStudent(students,
    2, 'David', 24, 'david@gmail.com', 'civil', 3.5
)
viewStudent(students);

// deleteStudent(students, 1);

viewStudent(students);

searchStudent(students, 1, 'John Doe');
// Display Array
// console.log(students);

calculateAverageResult(students);

countStudentDepartment(students);

saveStudentsToFile(students);