// contact.js - contact form validation
// Written by: Saniya
// This form checks the input and shows a confirmation message.
// Sending a real email requires a backend server, which is outside our scope.

var contactForm = document.getElementById("contactForm");
var contactMsg = document.getElementById("contactMsg");

contactForm.onsubmit = function (e) {
  e.preventDefault();

  var name = document.getElementById("cname").value.trim();
  var email = document.getElementById("cemail").value.trim();
  var message = document.getElementById("cmessage").value.trim();
  var ok = true;

  if (name === "") {
    document.getElementById("cnameError").textContent = "Please enter your name.";
    ok = false;
  } else {
    document.getElementById("cnameError").textContent = "";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("cemailError").textContent = "Please enter a valid email.";
    ok = false;
  } else {
    document.getElementById("cemailError").textContent = "";
  }

  if (message.length < 10) {
    document.getElementById("cmessageError").textContent = "Message should be at least 10 characters.";
    ok = false;
  } else {
    document.getElementById("cmessageError").textContent = "";
  }

  if (ok) {
    contactMsg.textContent = "Thanks " + name + ", we have received your message.";
    contactMsg.className = "message";
    contactForm.reset();
  } else {
    contactMsg.className = "message hidden";
  }
};
