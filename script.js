// Temporary data 
let events = [];
let registrations = [];

// Login
function login() {
  let role = document.getElementById("role").value;
  location.href = role === "admin" ? "admin.html" : "user.html";
}

// Logout
function logout() {
  location.href = "index.html";
}


function addEvent() {
  let company = document.getElementById("company").value;
  let role = document.getElementById("jobRole").value;
  let date = document.getElementById("date").value;

  if (!company || !role || !date) {
    alert("Fill all fields");
    return;
  }

  events.push(company + " - " + role);
  alert("Event Added");

  showEvents();
}

// SHOW EVENTS 
function showEvents() {
  let list = document.getElementById("eventList");
  if (!list) return;

  list.innerHTML = "";
  events.forEach(e => {
    let li = document.createElement("li");
    li.innerHTML = e + 
      ` <button onclick="openRegister('${e}')">Register</button>`;
    list.appendChild(li);
  });
}

// OPEN REGISTER
let selectedEvent = "";
function openRegister(eventName) {
  selectedEvent = eventName;
  location.href = "register.html";
}

// REGISTER STUDENT
function submitRegistration() {
  registrations.push({
    name: studentName.value,
    email: emailId.value,
    college: collegeName.value,
    event: selectedEvent
  });

  alert("Registered Successfully");
  location.href = "admin.html";
}

// ADMIN VIEW
function showData() {
  let table = document.getElementById("registrationList");
  if (!table) return;

  registrations.forEach(r => {
    let row = table.insertRow();
    row.insertCell(0).innerText = r.name;
    row.insertCell(1).innerText = r.email;
    row.insertCell(2).innerText = r.college;
    row.insertCell(3).innerText = r.event;
  });
}
