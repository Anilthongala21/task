
// Task 1: Student Registration Form
let studentName = "sravan";
let age = 21;
let department = "Computer Science";
let cgpa = 8.7;

console.log("Student Name :", studentName);
console.log("Age :", age);
console.log("Department :", department);

console.log("CGPA :", cgpa);
// Task 2: Employee Details
let employee = {
    employeeId: "EMP1234",
    employeeName: "sravan",
    department: "Frontend",
    salary: 30000
};

console.log("Employee Name :", employee.employeeName);
console.log("Salary :", employee.salary);

// Task 3: Shopping Cart
let products = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Headset"
];

console.log("First Product :", products[0]);
console.log("Last Product :", products[4]);
console.log("Total Products :", products.length);

// Task 4: Student Marks
let m1 = 80;
let m2 = 75;
let m3 = 90;
let m4 = 85;
let m5 = 70;

let total = m1 + m2 + m3 + m4 + m5;
let average = total / 5;

console.log("Total :", total);
console.log("Average :", average);

// Task 5: Age Checker
let age = 20;

if(age >= 18){
    console.log("Eligible to Vote");
}
else{
    console.log("Not Eligible");
}

// Task 6: Login System
let username = "admin";
let password = "12345";

if(username === "admin" && password === "1235"){
    console.log("Login Successful");
}
else{
    console.log("Invalid Username or Password");
}

// Task 7: Calculator
let a = 20;
let b = 10;

console.log("Addition :", a + b);
console.log("Subtraction :", a - b);
console.log("Multiplication :", a * b);
console.log("Division :", a / b);
console.log("Modulus :", a % b);

// Task 8: Electricity Bill
let customerName = "Rahul";
let units = 150;
let bill;

if(units <= 100){
    bill = units * 2;
}
else if(units <= 200){
    bill = units * 4;
}
else{
    bill = units * 6;
}

console.log("Customer Name :", customerName);
console.log("Units :", units);
console.log("Bill Amount :", bill);

// Task 9: Employee Salary
let basicSalary = 25000;
let bonus = 5000;
let grossSalary = basicSalary + bonus;
console.log("Gross Salary :", grossSalary);

// Task 10: Movie Ticket Price
let ticketPrice = 200;
let tickets = 4;
let total = ticketPrice * tickets;

console.log("Ticket Price :", ticketPrice);
console.log("Tickets :", tickets);
console.log("Total Amount :", total);

//Task 11: Product Discount
let productName = "Laptop";
let price = 6000;
let discount;
let finalPrice;

if(price > 5000){
    discount = price * 20 / 100;
}
else{
    discount = price * 10 / 100;
}

finalPrice = price - discount;
console.log("Product :", productName);
console.log("Original Price :", price);
console.log("Discount :", discount);
console.log("Final Price :", finalPrice);

// Task 12: Function Practice
function studentDetails(name, department, cgpa){

    console.log("Name :", name);
    console.log("Department :", department);
    console.log("CGPA :", cgpa);

}

studentDetails("Rahul","Computer Science",8.7);

//Task 13: Bank Balance
let accountHolder = "Rahul";
let currentBalance = 50000;
let withdrawAmount = 10000;
let remainingBalance = currentBalance - withdrawAmount;

console.log("Account Holder :", accountHolder);
console.log("Current Balance :", currentBalance);
console.log("Withdraw Amount :", withdrawAmount);
console.log("Remaining Balance :", remainingBalance);

// Task 14: Mobile Recharge
let mobileNumber = "9502824814";
let rechargeAmount = 299;

console.log("Recharge Successful");
console.log("Mobile Number :", mobileNumber);
console.log("Recharge Amount :", rechargeAmount);

// Task 15: Restaurant Bill
let foodName = "fast food";
let quantity = 2;
let price = 180;
let totalBill = quantity * price;

console.log("Food Name :", foodName);
console.log("Quantity :", quantity);
console.log("Price :", price);
console.log("Total Bill :", totalBill);

// Mini Project

// Employee Management System

let employeeName = "sravan";
let employeeId = "EMP1234";
let department = "Frontend";
let basicSalary = 30000;
let bonus = 5000;
let experience = 3;


let skills = ["HTML", "CSS", "JavaScript", "React"];

let employee = {
    id: employeeId,
    name: employeeName,
    department: department,
    salary: basicSalary,
    experience: experience,
    skills: skills
};

function displayEmployee() {

    console.log("----- Employee Details -----");
    console.log("Employee ID :", employee.id);
    console.log("Employee Name :", employee.name);
    console.log("Department :", employee.department);
    console.log("Basic Salary :", employee.salary);
}

function calculateSalary() {

    let totalSalary = employee.salary + bonus;

    console.log("Bonus :", bonus);
    console.log("Total Salary :", totalSalary);
}

function checkExperience() {

    if(employee.experience >= 5){

        console.log("Employee is Experienced");

    }
    else{

        console.log("Employee is Fresher");
    }
}

function displaySkills() {

    console.log("----- Employee Skills -----");

    for(let skill of employee.skills){

        console.log(skill);
    }
}


displayEmployee();

calculateSalary();

checkExperience();

displaySkills();
