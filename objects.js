// JavaScript Objects - Employee Management

// 1. Creating Three Objects
let employee1 = {
    name: "Akshaya",
    role: "AI Developer",
    salary: 30000
};

let employee2 = {
    name: "Sravani",
    role: "Web Developer",
    salary: 25000
};

let employee3 = {
    name: "Pravallika",
    role: "Data Analyst",
    salary: 28000
};

// 2. Accessing Object Properties
console.log("Employee 1 Name:", employee1.name);
console.log("Employee 2 Role:", employee2.role);

// 3. Displaying Object Values
console.log("Employee 1 Values:", Object.values(employee1));

// 4. Updating a Property
employee1.salary = 35000;
console.log("Updated Salary:", employee1.salary);

// 5. Adding a New Property
employee1.department = "Artificial Intelligence";
console.log("After Adding Department:", employee1);

// 6. Removing a Property
delete employee2.salary;
console.log("After Removing Salary:", employee2);

// 7. Displaying All Employees
let employees = [employee1, employee2, employee3];

console.log("All Employee Records:");
employees.forEach((employee) => {
    console.log(employee);
});