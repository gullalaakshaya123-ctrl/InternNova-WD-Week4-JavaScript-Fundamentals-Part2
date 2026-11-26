// 1. Function Declaration
function greetStudent(name) {
    return "Hello, " + name + "! Welcome to JavaScript.";
}

// 2. Function with Parameters and Arguments
function calculateTotal(marks1, marks2, marks3) {
    return marks1 + marks2 + marks3;
}

// 3. Function with Return Value
function calculateAverage(total) {
    return total / 3;
}

// 4. Arrow Function
const calculatePercentage = (obtained, total) => (obtained / total) * 100;

// 5. Multiple Functions
function displayResult() {
    let total = calculateTotal(85, 90, 80);
    let average = calculateAverage(total);
    let percentage = calculatePercentage(total, 300);

    console.log(greetStudent("Akshaya"));
    console.log("Total Marks:", total);
    console.log("Average Marks:", average);
    console.log("Percentage:", percentage + "%");
}

// Calling the function
displayResult();