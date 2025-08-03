// Starter data
const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // no grade, should use default
];

// Start coding here...
// Task 1
const originalNames = document.getElementById("originalnames");
const uppercaseNames = document.getElementById("uppercasenames");
const studentNames = students.map(student => student.name);
const namesUpper = students.map(student => student.name.toUpperCase());

originalNames.textContent = studentNames.join(" ");
uppercaseNames.textContent = namesUpper.join(" ");

// Task 2
const topStudents = students.filter(({ grade = 0 }) => grade >= 85 );
const topStudentNames = topStudents.map(s => s.name).join("<br>");
document.getElementById("top-students").innerHTML = topStudentNames;

// Task 3
const totalGrades = students.reduce((acc, student) => acc + (student.grade ?? 0), 0);
const averageGrade = totalGrades / students.length;
document.getElementById("average-grade").innerHTML = averageGrade.toFixed(2);


// Task 4 & 5
function displayStudent({ name, grade = 0 }) {
  return `Name: ${name}, Grade: ${grade}`;
}

const studentInfo = students.map(student => displayStudent(student)).join("<br>");
document.getElementById("student-info").innerHTML = studentInfo;

