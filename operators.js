let a = 10;
let b = 5;
console.log(a + b); // 15
console.log(a - b); // 5
console.log(a * b); // 50
console.log(a / b); // 2
console.log(a % b); // 0
console.log(a > b); // true
console.log(a == b); // false
console.log(a === b);// false
console.log(5 == "5"); // true
console.log(10 === 5); // false
let skills = ["HTML", "CSS", "JavaScript"]; 
for (let item of skills) { 
console.log(item); 
} 
let student = { 
name: "Arun", 
age: 20 
}; 
for (let key1 in student) { 
console.log(key1, student[key1]); 
} 
const multiply = function(a, b) { 
    return a * b; 
}; 
  
console.log(multiply(5, 4));
const subtract = (a, b) => a - b; 
  
console.log(subtract(10, 5)); 
function greet(name = "Student") { 
    console.log("Hello " + name); 
} 
  
greet(); 
greet("Arun"); 
let globalValue = 100; 
  
function display() { 
    let localValue = 50; 
    console.log(globalValue); 
    console.log(localValue); 
} 
  
display(); 
console.log(globalValue); 
// console.log(localValue);  
function greet() { 
    return "Hello"; 
} 
  
let message = greet; 
  
console.log(message());
function calculate(a, b, operation) { 
    return operation(a, b); 
} 
  
let result = calculate(10, 5, (x, y) => x + y); 
  
console.log(result); // 15
function counter() { 
    let count = 0; 
  
    return function() { 
        count++; 
        return count; 
    }; 
} 
  
const increment = counter(); 
  
console.log(increment()); // 1 
console.log(increment()); // 2 
console.log(increment()); // 3 
let numbers = [1, 2, 3, 4]; 
let squares = numbers.map(n => n * n); 
console.log(squares);
console.log(numbers); 
// [1, 4, 9, 16] 
let marks = [45, 80, 35, 90]; 
  
let passed = marks.filter(mark => mark >= 50); 
  
console.log(passed);
console.log(marks);
const student1 = {
  id: 101,
  name: "Meena",
  active: true
};
// JavaScript object fi JSON string
const jsonText = JSON.stringify(student1);
console.log(jsonText);
// JSON string fi JavaScript object
const parsedStudent = JSON.parse(jsonText);
console.log(parsedStudent.name); // Meena
// fetch("https://jsonplaceholder.typicode.com/users")
//   .then(response => response.json())
//   .then(users => console.log(users))
//   .catch(error => console.log("Error:", error));
async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );
    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.log("Unable to load users:", error.message);
     }
}
getUsers();
console.log("Start"); 
  
setTimeout(() => { 
    console.log("After 2 seconds"); 
}, 2000);
console.log("End");
