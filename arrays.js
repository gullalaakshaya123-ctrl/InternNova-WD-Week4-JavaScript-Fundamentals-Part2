// JavaScript Arrays - Student Dataset

// 1. Creating an Array
let students = ["Akshaya", "Sravani", "Pravallika", "Thanuja"];

console.log("Original Array:", students);

// 2. Accessing Array Elements
console.log("First Student:", students[0]);
console.log("Last Student:", students[students.length - 1]);

// 3. Adding Elements
students.push("Divya");
console.log("After Adding:", students);

// 4. Removing Elements
students.pop();
console.log("After Removing:", students);

// 5. Updating Elements
students[1] = "Sneha";
console.log("After Updating:", students);

// 6. Iterating through Array
console.log("Student List:");
students.forEach((student, index) => {
    console.log(index + 1 + ".", student);
});

// 7. Basic Array Methods
console.log("Array Length:", students.length);
console.log("Sorted Array:", [...students].sort());
console.log("Includes Akshaya:", students.includes("Akshaya"));
console.log("Joined Names:", students.join(", "));