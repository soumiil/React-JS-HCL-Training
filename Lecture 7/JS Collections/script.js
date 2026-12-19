const letters = new Set(["a", "b", "c", "c"]);
document.getElementById("div1").innerHTML = "The letters set has " + letters.size + " values"

const letters1 = new Set();
letters1.add("a");
letters1.add("b");
letters1.add("c");
letters1.add("c");
document.getElementById("div2").innerHTML = "The letters1 set has " + letters1.size + " values"

// Show a set as list
const letters2 = new Set(["a", "b", "c", "c"]);
let text = "";
for(const x of letters2) {
    text += x + " ";
}
document.getElementById("div3").innerHTML = text;

// weak set - collection of values where the values must be object
let weakSet = new WeakSet();
let myObj = {
    fname: "Soumil",
    lname: "Agarwal",
}
weakSet.add(myObj);
let v = weakSet.has(myObj);
document.getElementById("div4").innerHTML = "Does this weakset contains an object: " + v;

// Map using set method
const fruits = new Map();
fruits.set("Apple", 500);
fruits.set("Banana", 200);
fruits.set("Orange", 300);

let num = fruits.get("Apple");
document.getElementById("div5").innerHTML = "There are " + num + " apples";

// Map using array initialisation
let fruits1 = new Map([
    ["Apple", 500],
    ["Banana", 200],
    ["Orange", 300],
]);

let num1 = fruits1.get("Banana");
document.getElementById("div6").innerHTML = "There are " + num1 + " bananas";
