// console.log("A");
// setTimeout(() => {
//     console.log("B - timer finished");
// }, 2000);
// console.log("C");
function greet(name, callback) {
    console.log("Hello, " + name);
    callback();
}
function sayWelcome() {
    console.log("Welcome to JavaScript!");
}
greet("Anita", sayWelcome);