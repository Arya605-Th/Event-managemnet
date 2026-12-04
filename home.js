
var featuredBox = document.getElementById("featured");
var html = "";

for (var i = 0; i < 3; i++) {
  var ev = events[i];
  var buttons = '<a class="btn light" href="events.html?id=' + ev.id + '">Details</a>' +
                '<a class="btn" href="register.html?event=' + ev.id + '">Register</a>';
  html = html + makeCard(ev, buttons);
}

featuredBox.innerHTML = html;
