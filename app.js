// Inside the <script> tags in your HTML
    var students = [
        { name: "Jhone", class: 10 },
        { name: "Doe", class: 9 },
        { name: "Mark", class: 10 },
        { name: "James", class: 8 },
        { name: "Alice", class: 11 },
        { name: "Bob", class: 9 },
        { name: "Charlie", class: 10 },
        { name: "David", class: 8 },
        { name: "Eve", class: 11 },
        { name: "Frank", class: 9 }
    ];

    function loadStudents() {
        var tableBody = document.getElementById("studentTable").getElementsByTagName('tbody')[0];
        tableBody.innerHTML = ""; // Clear existing rows
        var i;
        for (i = 0; i < students.length; i++) {
            var student = students[i];
            var row = tableBody.insertRow();

            var indexCell = row.insertCell(0);
            var nameCell = row.insertCell(1);
            var classCell = row.insertCell(2);
            var actionCell = row.insertCell(3);

            indexCell.textContent = i;
            nameCell.textContent = student.name;
            classCell.textContent = student.class;

            var deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.onclick = (function(index) {
                return function() {
                    deleteRow(index);
                };
            })(i);
            actionCell.appendChild(deleteButton);
        }
    }

    window.onload = loadStudents;

    function deleteRow(index) {
        if (index > -1 && index < students.length) {
            students.splice(index, 1); 
            loadStudents();
        }
    }



            var counter = 0; // Using var as per the requirement

        var counterDisplay = document.getElementById('counterDisplay');
        var increaseButton = document.getElementById('increaseButton');
        var decreaseButton = document.getElementById('decreaseButton');

        increaseButton.addEventListener('click', function() {
            counter = counter + 1; // Increment counter
            counterDisplay.textContent = counter; // Update display
        });

        decreaseButton.addEventListener('click', function() {
            counter = counter - 1; // Decrement counter
            counterDisplay.textContent = counter; // Update display
        });


// 

                var signupForm = document.getElementById('signupForm');
        var displayData = document.getElementById('displayData');

        signupForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission

            var username = document.getElementById('username').value;
            var email = document.getElementById('email').value;
            var password = document.getElementById('password').value;

            displayData.innerHTML = `
                <p><strong>Username:</strong> ${username}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Password:</strong> ${password}</p>
            `;

            signupForm.reset();
        });

        // 

function toggleDetails() {
  var fullDetails = document.getElementById("fullDetails");
  var button = document.querySelector("button");

  if (fullDetails.style.display === "none") {
    fullDetails.style.display = "inline"; 
    button.innerHTML = "Read Less"; 
  } else {
    fullDetails.style.display = "none";
    button.innerHTML = "Read More"; 
  }
}

// 

        var students = []; // Array to store student objects

        document.getElementById('studentForm').addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission

            var studentName = document.getElementById('studentName').value;
            var studentId = document.getElementById('studentId').value;
            var studentGrade = document.getElementById('studentGrade').value;

            var newStudent = {
                name: studentName,
                id: studentId,
                grade: studentGrade
            };

            students.push(newStudent);
            renderTable(); // Update the table
            this.reset(); // Clear the form
        });


// 
