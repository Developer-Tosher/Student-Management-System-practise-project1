import {Student} from './student';
import {writeFileSync} from 'fs';

export function saveStudentsToFile(students: Student[]): void {
    try{
        const jsonData = JSON.stringify(students, null, 2);
        writeFileSync('../data/students.json', jsonData, 'utf-8');
        console.log('Students data saved to students.json');
        
    }catch(error){
        console.error('Error saving students data to file:', error);
        console.log(error);
    }
}
