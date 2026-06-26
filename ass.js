// student_management_system.js

// Array of student objects
const students = [
    {
        id: 1,
        name: "John",
        age: 20,
        department: "Computer Science",
        scores: [70, 85, 90]
    },
    {
        id: 2,
        name: "Mary",
        age: 21,
        department: "Mathematics",
        scores: [45, 50, 40]
    },
    {
        id: 3,
        name: "David",
        age: 22,
        department: "Physics",
        scores: [88, 92, 84]
    },
    {
        id: 4,
        name: "Sarah",
        age: 19,
        department: "Biology",
        scores: [60, 75, 68]
    },
    {
        id: 5,
        name: "Michael",
        age: 23,
        department: "Chemistry",
        scores: [95, 89, 93]
    }
];

// Task 1: Display All Students
 for (const student of students)
  console.log(`ID: ${student.id}, NAME: ${student.name}, AGE: ${student.age}, DEPARTMENT: ${student.department}, SCORE: ${student.scores[2]} `)

for (let i = 0; i < students.length; i++) {
    console.log(`ID: ${students[i].id}, NAME: ${students[i].name}, AGE: ${students[i].age}, DEPARTMENT: ${students[i].department}, SCORE: ${students[i].scores} `)    
}

// Task 2: Calculate Average Score
console.log("AVERAGE SCORES");

students.forEach(student => {
    const total = student.scores.reduce((sum, score) => sum + score, 0);
    const average = total / student.scores.length;

    console.log(
        `${student.name} - Average Score: ${average.toFixed(2)}`
    );
});


// // Task 3: Determine Pass or Fail
console.log(" PASS OR FAIL");

students.forEach(student => {
    const total = student.scores.reduce((sum, score) => sum + score, 0);
    const average = total / student.scores.length;

    let status;
    if (average >= 50) {
        status = "PASS";
    } else {
        status = "FAIL"
    }
    // const status = average >= 50 ? "PASS" : "FAIL";

    console.log(`${student.name}(${average.toFixed(2)}) - ${status}`);
});

// Task 4: Find the Best Student
let bestStudent = null;
let highestAverage = 0;

students.forEach(student => {
    const total = student.scores.reduce((sum, score) => sum + score, 0);
    const average = total / student.scores.length;

    if (average > highestAverage) {
        highestAverage = average;
        bestStudent = student;
    }
});

console.log(" BEST STUDENT ");
console.log(`Name: ${bestStudent.name}`);
console.log(`Average Score: ${highestAverage.toFixed(2)}`);