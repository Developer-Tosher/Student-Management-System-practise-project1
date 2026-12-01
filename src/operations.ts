import {Student} from './student';

export function addStudent(
    students:Student[],
    newStudent:Student
):void{
    const existingStudent = students.find(
        student => student.id === newStudent.id
    )
    if(existingStudent){
        console.log('error- student is already exists.');
    } else{
        students.push(newStudent);
        console.log(`student added successfully.`);
    }
}