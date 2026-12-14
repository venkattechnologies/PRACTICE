const students = [
 { id: 1, name: "Anu", marks: 85, department: "CSE" },
 { id: 2, name: "Ravi", marks: 62, department: "ECE" },
 { id: 3, name: "Sara", marks: 92, department: "CSE" },
 { id: 4, name: "John", marks: 48, department: "EEE" }
];
console.log(students[0].name); // Anu
console.log(students[2].marks); // 92
const passedStudents = students.filter(function(student) {
 return student.marks >= 50;
});
console.log(passedStudents);
const cseStudents = students.filter(
 student => student.department === "CSE"
);
console.log(cseStudents);
const marksWithBonus = students.map(student => ({
 name: student.name,
 total: student.marks + 5
}));
console.log(marksWithBonus);
console.log(5 == "5");   // true 
console.log(5 === "5");   // false 
