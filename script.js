// Student Record Manager Mini Project

// 1. Creating an Array
let students = [];

// 2. Selecting HTML Elements
const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentMarks = document.getElementById("studentMarks");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");
const totalStudents = document.getElementById("totalStudents");

// 3. Function to Display Students
function displayStudents() {
    studentList.innerHTML = "";

    students.forEach((student, index) => {
        const card = document.createElement("div");
        card.className = "student-card";

        const details = document.createElement("span");
        details.textContent =
            `${index + 1}. ${student.name} - ${student.marks}/100`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteStudent(index);
        });

        card.appendChild(details);
        card.appendChild(deleteButton);
        studentList.appendChild(card);
    });

    totalStudents.textContent = `Total Students: ${students.length}`;
}

// 4. Function to Add Student
function addStudent(name, marks) {
    const student = {
        name: name,
        marks: marks
    };

    students.push(student);
    displayStudents();
}

// 5. Function to Delete Student
function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
    message.textContent = "Student record deleted!";
}

// 6. Submit Event
studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = studentName.value.trim();
    const marks = Number(studentMarks.value);

    if (name === "" || marks < 0 || marks > 100) {
        message.textContent = "Please enter valid student details.";
        return;
    }

    addStudent(name, marks);

    message.textContent = "Student added successfully!";

    studentForm.reset();
    studentName.focus();
});

// 7. Input Event
studentName.addEventListener("input", () => {
    message.textContent = "";
});

displayStudents();