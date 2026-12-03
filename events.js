// events.js - event list, category filter and details box
// Written by: Rajshree

var listBox = document.getElementById("eventList");
var filterBox = document.getElementById("filters");
var detailBox = document.getElementById("detailBox");

var selectedCategory = "All"; // which filter is active right now

// 1. Make the filter buttons (All + every unique category in events)
function makeFilters() {
  var categories = ["All"];
  for (var i = 0; i < events.length; i++) {
    if (categories.indexOf(events[i].category) === -1) {
      categories.push(events[i].category);
    }
  }

  filterBox.innerHTML = "";
  for (var j = 0; j < categories.length; j++) {
    var btn = document.createElement("button");
    btn.textContent = categories[j];
    if (categories[j] === selectedCategory) {
      btn.className = "selected";
    }
    btn.onclick = function () {
      selectedCategory = this.textContent;
      makeFilters(); // redraw buttons so active category is highlighted
      showEvents();  // redraw event cards
    };
    filterBox.appendChild(btn);
  }
}

// 2. Show the event cards matching the selected category
function showEvents() {
  var html = "";
  for (var i = 0; i < events.length; i++) {
    var ev = events[i];
    if (selectedCategory === "All" || ev.category === selectedCategory) {
      var buttons = '<button class="btn light" onclick="showDetails(' + ev.id + ')">View Details</button>' +
                    '<a class="btn" href="register.html?event=' + ev.id + '">Register</a>';
      html = html + makeCard(ev, buttons);
    }
  }
  listBox.innerHTML = html;
}

// 3. Show full details of one event in the box above the list
function showDetails(id) {
  var ev = null;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id === id) {
      ev = events[i];
      break;
    }
  }
  if (!ev) return;

  detailBox.innerHTML =
    '<h2>' + ev.title + '</h2>' +
    '<p><b>Category:</b> ' + ev.category + '</p>' +
    '<p><b>Date &amp; Time:</b> ' + formatDate(ev.date) + ' at ' + ev.time + '</p>' +
    '<p><b>Venue:</b> ' + ev.venue + '</p>' +
    '<p><b>Entry Fee:</b> ' + formatPrice(ev.price) + '</p>' +
    '<p><b>Available Seats:</b> ' + ev.seats + '</p>' +
    '<p>' + ev.description + '</p>' +
    '<div class="btn-row">' +
      '<a class="btn" href="register.html?event=' + ev.id + '">Register for this event</a>' +
      '<button class="btn light" onclick="closeDetails()">Close</button>' +
    '</div>';

  detailBox.className = "detail-box"; // removes "hidden"
  window.scrollTo(0, 0);
}

// 4. Hide the details box
function closeDetails() {
  detailBox.className = "detail-box hidden";
}

// Start page
makeFilters();
showEvents();

// If linked from Home page (events.html?id=1), open that event's details automatically
var params = new URLSearchParams(window.location.search);
if (params.get("id")) {
  showDetails(Number(params.get("id")));
}
