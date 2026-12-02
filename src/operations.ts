import {Student} from './student';

export function addStudent(
    students:Student[],
    newStudent:Student
):void{
    const existingStudent = students.find(
        student => student.id === newStudent.id
    )
    if(existingStudent){
        console.log('error- this id has already exists with a student.');
    } else{
        students.push(newStudent);
        console.log(`student added successfully.`);
    }
} 

export function viewStudent(students:Student[]):void{
    if (students.length === 0){
        console.log('no students found.');
    } else{
        students.forEach (student =>{
            console.log(`Student ${students.indexOf(student) + 1}`);
            console.log('------------------------');
            console.log(`ID: ${student.id}`);
            console.log(`Name: ${student.name}`);
            console.log(`Age: ${student.age}`);
            console.log(`Email: ${student.email}`);
            console.log(`Department: ${student.department}`);
            console.log(`Result: ${student.result}`);
        })
        console.log("\n==================================");
    }
}

export function updateStudent(
    students:Student[],
    id:number,
    name:string,
    age:number,
    email:string,
    department:string,
    result:number
):void{
    //find student by id
    const student = students.find(
        student => student.id === id
    )
    if(!student){
        console.log(`Student not found with the id`);
        return;
    }else{
        //update the student details
        student.id = id;
        student.name = name;
        student.age = age;
        student.email = email;
        student.department = department;
        student.result = result;

        console.log(`Student Details updated successfully.`);
    }
}