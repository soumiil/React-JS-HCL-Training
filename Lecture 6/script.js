// JS Operators
let x = 5;
let y = 6;
let z = x*y;
document.getElementById("multiply").innerHTML = z;

// String Concatenation
let text = "Hello Soumil";
text += ", how are you?"
document.getElementById("text").innerHTML = text;

{
    let x = 5+5;
    let y = "5"+5;
    let z = "Hello"+5
    document.getElementById("st1").innerHTML = x;
    document.getElementById("st2").innerHTML = y;
    document.getElementById("st3").innerHTML = z;
}

function validate() {
    let votable;
    let age = Number(document.getElementById("age").value);

    if(isNaN(age)) {
        votable = "Input is not a number"
    } else {
        votable = (age < 18) ? "Too young" : "Old enough";
    }

    document.getElementById("voteResult").innerHTML = votable + " to vote";

}

function marksGrade() {
    let grade = "";
    let marks = Number(document.getElementById("marks").value)
    if(isNaN(marks)) {
        grade = "Invalid grade"
    } else if(marks >= 90) {
        grade = "Grade A++";
    } else if(marks >= 70 && marks < 90) {
        grade = "Grade B";
    } else if(marks >= 50 && marks < 70) {
        grade = "Grade C";
    } else if(marks >= 30 && marks < 50) {
        grade = "Grade D";
    } else {
        grade = "Failed";
    }
    document.getElementById("grade").innerHTML = grade;
}

const cars = ["AUDI", "BMW"]
document.getElementById("demo").innerHTML = cars[0] + "<br>" + cars[1];
{
    const cars = [];
    cars[0] = "G-WAGON"
    cars[1] = "BMW"
    cars[2] = "AUDI"
    document.getElementById("demo1").innerHTML = cars;
}

const gadi = ["AUDI", "BMW", "G-WAGON", "MARUTI"]
let i = 0;
let naam = ""
while(i < gadi.length) {
    naam += gadi[i] + "<br>"
    i++
}
document.getElementById("demo2").innerHTML = naam;

const fruits = ["orange", "apple"];
fruits.sort()
document.getElementById("demo3").innerHTML = fruits;