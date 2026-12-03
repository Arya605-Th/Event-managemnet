// data.js - the list of events used by every page
// Written by: Rajshree
// Since there is no backend database yet, events are stored in a simple array.
// Each event is an object. To add a new event, copy one block and change its values.

var events = [
  {
    id: 1,
    title: "Techfest 2027",
    category: "Technical",
    date: "2027-02-12",
    time: "10:00 AM",
    venue: "Main Auditorium",
    price: 0,
    seats: 200,
    description: "A full day of coding contests, project demos and short talks by students and guest speakers."
  },
  {
    id: 2,
    title: "Annual Cultural Night",
    category: "Cultural",
    date: "2027-02-20",
    time: "6:00 PM",
    venue: "Open Air Theatre",
    price: 100,
    seats: 500,
    description: "Dance, music and drama performances by college clubs. Food stalls will be open all evening."
  },
  {
    id: 3,
    title: "Web Development Workshop",
    category: "Workshop",
    date: "2027-03-05",
    time: "11:00 AM",
    venue: "Computer Lab 2",
    price: 50,
    seats: 40,
    description: "A hands-on workshop where you build and publish a small website using HTML, CSS and JavaScript."
  },
  {
    id: 4,
    title: "Inter-College Cricket Cup",
    category: "Sports",
    date: "2027-03-14",
    time: "8:00 AM",
    venue: "College Ground",
    price: 0,
    seats: 300,
    description: "Eight college teams play knockout matches. Come and support your team."
  },
  {
    id: 5,
    title: "Career Guidance Seminar",
    category: "Seminar",
    date: "2027-03-22",
    time: "2:00 PM",
    venue: "Seminar Hall A",
    price: 0,
    seats: 120,
    description: "Industry speakers talk about internships, resumes and how to prepare for interviews."
  },
  {
    id: 6,
    title: "Photography Walk",
    category: "Workshop",
    date: "2027-04-02",
    time: "7:00 AM",
    venue: "City Garden",
    price: 30,
    seats: 25,
    description: "A guided morning walk where you learn basic composition and lighting with your phone or camera."
  },
  {
    id: 7,
    title: "Hackathon 24",
    category: "Technical",
    date: "2027-04-17",
    time: "9:00 AM",
    venue: "Innovation Lab",
    price: 150,
    seats: 80,
    description: "Teams of four build a working prototype in 24 hours. Prizes for the top three teams."
  },
  {
    id: 8,
    title: "Open Mic Evening",
    category: "Cultural",
    date: "2027-04-25",
    time: "5:30 PM",
    venue: "Student Cafe",
    price: 0,
    seats: 60,
    description: "Sing, read a poem, tell a joke or just listen. Everyone is welcome on stage."
  }
];

// Helper: turns "2027-02-12" into "12 Feb 2027"
function formatDate(dateText) {
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var parts = dateText.split("-");
  var monthNumber = parseInt(parts[1], 10);
  return parseInt(parts[2], 10) + " " + months[monthNumber - 1] + " " + parts[0];
}

// Helper: shows "Free" for 0, otherwise "Rs. 100"
function formatPrice(price) {
  if (price === 0) {
    return "Free";
  }
  return "Rs. " + price;
}

// Helper: builds the HTML for one event card (used by Home page and Events page)
function makeCard(ev, buttonsHtml) {
  return '<div class="card">' +
           '<div class="card-top">' + ev.category + '</div>' +
           '<div class="card-body">' +
             '<h3>' + ev.title + '</h3>' +
             '<p>' + formatDate(ev.date) + ' at ' + ev.time + '</p>' +
             '<p>' + ev.venue + ' (' + ev.seats + ' seats)</p>' +
             '<p class="price">' + formatPrice(ev.price) + '</p>' +
             '<div class="btn-row">' + buttonsHtml + '</div>' +
           '</div>' +
         '</div>';
}
