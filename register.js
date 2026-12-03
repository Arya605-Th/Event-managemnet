// register.js - registration form, validation, fee calculation and saving
// Written by: Nikhil
// There is no server, so registrations are saved in the browser using localStorage.

var form = document.getElementById("regForm");
var eventSelect = document.getElementById("eventSelect");
var ticketsInput = document.getElementById("tickets");
var totalFeeText = document.getElementById("totalFee");
var successBox = document.getElementById("successBox");
var tableBody = document.getElementById("regTableBody");

// 1. Fill the dropdown with all events
for (var i = 0; i < events.length; i++) {
  var option = document.createElement("option");
  option.value = events[i].id;
  option.textContent = events[i].title + " (" + formatDate(events[i].date) + " - " + formatPrice(events[i].price) + ")";
  eventSelect.appendChild(option);
}

// 2. Helper to find an event object by its ID
function findEventById(id) {
  for (var i = 0; i < events.length; i++) {
    if (events[i].id === id) {
      return events[i];
    }
  }
  return null;
}

// 3. Calculate and display total fee whenever event or ticket count changes
function updateTotal() {
  var chosenId = Number(eventSelect.value);
  var qty = Number(ticketsInput.value);
  var ev = findEventById(chosenId);

  if (!ev || isNaN(qty) || qty < 1) {
    totalFeeText.textContent = "Rs. 0";
    return;
  }

  var total = ev.price * qty;
  totalFeeText.textContent = formatPrice(total);
}

eventSelect.onchange = updateTotal;
ticketsInput.oninput = updateTotal;

// 4. If we came from the Home or Events page, pre-select the event (register.html?event=3)
var params = new URLSearchParams(window.location.search);
if (params.get("event")) {
  eventSelect.value = params.get("event");
}
updateTotal();

// 5. Small helper to show or clear an error message under a field
function setError(id, text) {
  document.getElementById(id).textContent = text;
}

// 6. Check every field. Returns true only if everything is valid.
function validateForm() {
  var ok = true;

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var tickets = Number(ticketsInput.value);

  if (name === "") {
    setError("nameError", "Please enter your name.");
    ok = false;
  } else {
    setError("nameError", "");
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setError("emailError", "Please enter a valid email.");
    ok = false;
  } else {
    setError("emailError", "");
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    setError("phoneError", "Phone must be 10 digits.");
    ok = false;
  } else {
    setError("phoneError", "");
  }

  if (eventSelect.value === "") {
    setError("eventError", "Please choose an event.");
    ok = false;
  } else {
    setError("eventError", "");
  }

  if (tickets < 1 || tickets > 5 || isNaN(tickets)) {
    setError("ticketError", "Tickets must be between 1 and 5.");
    ok = false;
  } else {
    setError("ticketError", "");
  }

  return ok;
}

// 7. Read saved registrations from localStorage
function getRegistrations() {
  var saved = localStorage.getItem("registrations");
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

// 8. Show saved registrations in the table
function showTable() {
  var list = getRegistrations();
  var html = "";
  for (var i = 0; i < list.length; i++) {
    html = html +
      "<tr>" +
        "<td>" + list[i].id + "</td>" +
        "<td>" + list[i].name + "</td>" +
        "<td>" + list[i].eventTitle + "</td>" +
        "<td>" + list[i].tickets + "</td>" +
        "<td>" + list[i].totalPaid + "</td>" +
      "</tr>";
  }
  if (list.length === 0) {
    html = '<tr><td colspan="5">No registrations yet.</td></tr>';
  }
  tableBody.innerHTML = html;
}

// 9. Clear saved registrations (helpful during project demo)
function clearRegistrations() {
  localStorage.removeItem("registrations");
  successBox.className = "message hidden";
  showTable();
}

// 10. When the form is submitted
form.onsubmit = function (e) {
  e.preventDefault();

  if (!validateForm()) {
    successBox.className = "message hidden";
    return;
  }

  var list = getRegistrations();
  var chosenId = Number(eventSelect.value);
  var chosenEvent = findEventById(chosenId);
  var qty = Number(ticketsInput.value);

  var newReg = {
    id: "REG" + (list.length + 1),
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    eventTitle: chosenEvent.title,
    tickets: qty,
    totalPaid: formatPrice(chosenEvent.price * qty)
  };

  list.push(newReg);
  localStorage.setItem("registrations", JSON.stringify(list));

  successBox.textContent = "Thank you " + newReg.name + "! Your registration ID is " + newReg.id + " (" + newReg.totalPaid + ").";
  successBox.className = "message";
  form.reset();
  updateTotal();
  showTable();
};

showTable();
