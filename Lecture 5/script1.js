// Primitive Types

let fname = "Soumil"; // STRING
let age = 30; // NUMBER
let isActive = false; // BOOLEAN
let result; // UNDEFINED
let data = null; // NULL
let big = 1234556442234n; // BIGINT
let id = Symbol("id") // SYMBOL

console.log(typeof fname)
console.log(typeof age)
console.log(typeof isActive)
console.log(typeof result)
console.log(typeof data)
console.log(typeof big)
console.log(typeof id)


// NON PRIMITIVES

let student = {
    name: "Soumil",
    age: 22,
    college: "JECRC"
} // OBJECT
console.log(student)
console.log(student.name) // literal lookup
console.log(student["name"]) // dynamic expression evaluation
student.salary = 10;
console.log(student)
console.log(typeof student)

let marks = [10,20,30,60,94]; // ARRAY
console.log(marks)
console.log(typeof marks)

console.log(typeof undefined) // undefined
console.log(typeof null) // object

// CASE 1:
const student1 = {
    fname: "Soumil",
    lname: "Agarwal",
    age: 22
};

student1.fname = "Rajesh"
student1.lname = "Sharma"

// student1 = {}; // cannot re-assign constant variable reference

console.log(student1.fname + " " + student1.lname);