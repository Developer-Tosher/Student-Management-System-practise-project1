"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateAverageResult = calculateAverageResult;
exports.countStudentDepartment = countStudentDepartment;
function calculateAverageResult(students) {
    if (students.length === 0) {
        console.log("No Student available to calculate average reult");
        return;
    }
    else {
        const totalResult = students.reduce((sum, student) => sum + student.result, 0);
        console.log(`Average Result of Students: 
        ${totalResult / students.length}`);
        return;
    }
}
// statistics Total Student ও Department অনুযায়ী Count দেখাবে
function countStudentDepartment(students) {
    if (students.length === 0) {
        console.log(`No students available`);
    }
    else {
        const totalStudents = students.length;
        const departmentCount = students.reduce((count, student) => {
            const department = student.department;
            count[department] = (count[department] || 0) + 1;
            return count;
        }, {});
        console.log(`Total Students: ${totalStudents}`);
        console.log(`Department Count:`);
        for (const department in departmentCount) {
            console.log(`${department}: ${departmentCount[department]}`);
        }
    }
}
//# sourceMappingURL=statistics.js.map