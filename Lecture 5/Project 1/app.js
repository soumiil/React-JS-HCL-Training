const table = document.getElementById("tab");

let var1 = Number(prompt("Enter first number: "))
let var2 = Number(prompt("Enter second number: "))

let sum = var1+var2;

let data = `
    <tr>
        <td>1</td>
        <td>${var1}</td>
        <td>+</td>
        <td>${var2}</td>
        <td>${sum}</td>
    </tr>
`
table.innerHTML += data;

let diff = var1 - var2;

data = `
    <tr>
        <td>2</td>
        <td>${var1}</td>
        <td>-</td>
        <td>${var2}</td>
        <td>${diff}</td>
    </tr>
`
table.innerHTML += data;

let mul = var1 * var2;

data = `
    <tr>
        <td>3</td>
        <td>${var1}</td>
        <td>x</td>
        <td>${var2}</td>
        <td>${mul}</td>
    </tr>
`
table.innerHTML += data;

let division = var1 / var2;
data = `
    <tr>
        <td>4</td>
        <td>${var1}</td>
        <td>/</td>
        <td>${var2}</td>
        <td>${division}</td>
    </tr>
`
table.innerHTML += data;