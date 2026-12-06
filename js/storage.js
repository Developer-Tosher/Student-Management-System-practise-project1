"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveStudentsToFile = saveStudentsToFile;
const fs_1 = require("fs");
function saveStudentsToFile(students) {
    try {
        const jsonData = JSON.stringify(students, null, 2);
        (0, fs_1.writeFileSync)('../data/students.json', jsonData, 'utf-8');
        console.log('Students data saved to students.json');
    }
    catch (error) {
        console.error('Error saving students data to file:', error);
        console.log(error);
    }
}
//# sourceMappingURL=storage.js.map