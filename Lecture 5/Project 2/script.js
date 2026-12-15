// Array to store student objects
let students = [];

const studentForm = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");

// Handle form submission
studentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Read values from inputs
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const rollNo = document.getElementById("rollNo").value.trim();
  const age = Number(document.getElementById("age").value);
  const department = document.getElementById("department").value;
  const semester = Number(document.getElementById("semester").value);

  // Check for duplicate roll number
  const exists = students.some(function (student) {
    return student.rollNo.toLowerCase() === rollNo.toLowerCase();
  });

  if (exists) {
    alert("A student with this Roll Number already exists.");
    return;
  }

  // Create student object
  const newStudent = {
    firstName: firstName,
    lastName: lastName,
    rollNo: rollNo,
    age: age,
    department: department,
    semester: semester
  };

  // Add to array and refresh table
  students.push(newStudent);
  renderTable();
  studentForm.reset();
});

// Render student records into the HTML table
function renderTable() {
  tableBody.innerHTML = "";

  if (students.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6" class="empty-msg">No student records added yet.</td></tr>';
    return;
  }

  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    const row = document.createElement("tr");

    row.innerHTML =
      "<td>" + s.rollNo + "</td>" +
      "<td>" + s.firstName + " " + s.lastName + "</td>" +
      "<td>" + s.age + "</td>" +
      "<td>" + s.department + "</td>" +
      "<td>" + s.semester + "</td>" +
      '<td><button type="button" class="delete-btn" onclick="deleteStudent(' + i + ')">Delete</button></td>';

    tableBody.appendChild(row);
  }
}

// Delete a student record by index
function deleteStudent(index) {
  students.splice(index, 1);
  renderTable();
}