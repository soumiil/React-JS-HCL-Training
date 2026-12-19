let heading = document.getElementById("heading");
heading.innerText += " How are you'll doing?"

let element1 = document.getElementsByClassName("message")
console.log(element1.length)
element1[0].style.color = "red"
element1[1].style.color = "blue"
element1[2].style.color = "green"

let para = document.getElementsByTagName("p")
console.log(para.length)
para[0].style.color = "red"
para[1].style.color = "blue"
para[2].style.color = "green"

let heading1 = document.querySelector("#heading1")
heading1.style.color = "red"

let message = document.querySelector(".message1")
console.log(message.textContent)

let messages = document.querySelectorAll(".message")
messages.forEach(m => console.log(m.textContent))

let divs = document.querySelectorAll("div")
function changeDivColor() {
    divs.forEach(d => d.style.backgroundColor = "beige")
}

// Traversal example
let student = document.getElementById("second")
console.log("Parent element: ",student.parentElement)
console.log("Next sibling: ", student.nextElementSibling)