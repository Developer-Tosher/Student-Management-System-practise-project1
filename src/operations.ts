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
        console.log("\n ==================================");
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

export function deleteStudent(
    students:Student[],
    id:number
):void{
    const studentIndex = students.findIndex(
        student => student.id === id
    )
    if(studentIndex !== -1){
        students.splice(studentIndex, 1);
        console.log(`Student deleted successfully.`);
    } else{
        console.log(`Student not found with the id ${id}.`);
    }
}

// search student by name or id
export function searchStudent(
    students: Student[], 
    id: number,
    keyword: string
): void{
     const results = students.filter(student =>
        student.id === id ||
        student.name.toLowerCase().includes(keyword.toLowerCase())
    );

    if (results.length === 0) {
        console.log(`Student not found with the name or id ${keyword}`);
        return;
    }

    console.log(`Students found with the name or id ${keyword}:`);

    results.forEach(student => {
        console.log(`ID: ${student.id}, Name: ${student.name}, Department: ${student.department}, 
            Result: ${student.result}, Email: ${student.email}, Age: ${student.age}`);
    });
    
}

/* 
export function searchStudent(
    students: Student[],
    searchTerm: string
): void {

    const keyword = searchTerm.trim().toLowerCase();

    if (keyword === "") {
        console.log("Please enter a name or id number.");
        return;
    }

    const results = students.filter(student =>
        student.name.toLowerCase().includes(keyword) ||
        String(student.id).includes(keyword)
    );

    if (results.length === 0) {
        console.log("Student not found!");
        return;
    }

    console.log("\n===== SEARCH RESULTS =====");

    results.forEach(student => {
        console.log(`ID: ${student.id}`);
        console.log(`Name: ${student.name}`);
        console.log(`Age: ${student.age}`);
        console.log(`Email: ${student.email}`);
        console.log(`Department: ${student.department}`);
        console.log(`Marks: ${student.result}`);
        console.log("-------------------------");
    });
}   
    */