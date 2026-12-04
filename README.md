# EventEase — Event Management System

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

A responsive, frontend-only college event discovery and registration web prototype built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **BCA – Applied Data Science & Analytics** at **MIT-ADT University, Pune**.

---

## Features
- **Homepage & Featured Events:** Clean navigation bar, 3-step registration guide, and featured upcoming campus events.
- **Dynamic Category Filtering:** Filter events by *All*, *Technical*, *Cultural*, *Workshop*, *Sports*, and *Seminar*, with an expandable details panel.
- **Interactive Registration & Fee Calculator:** Supports direct event pre-selection (`?event=id`), real-time ticket total calculation (`price × quantity`), and client-side form validation.
- **Browser Persistence (`localStorage`):** Generates a confirmation receipt (`REG1`, `REG2`, ...) and displays saved registrations in a live summary table.
- **Contact Enquiry Form:** Validated contact form alongside project and team details.

---

## Project Structure
```text
EventEase/
├── index.html          # Homepage with hero banner and featured events
├── events.html         # Full event catalog with category filters & details view
├── register.html       # Event registration form, fee calculator & saved table
├── about.html          # Project overview, team roles & validated contact form
├── css/
│   └── style.css       # Shared responsive styling and layout rules
└── js/
    ├── data.js         # Event dataset and date/price formatting helpers
    ├── home.js         # Renders featured events on the homepage
    ├── events.js       # Handles category filtering and expandable details
    ├── register.js     # Handles validation, fee calculation & localStorage
    └── contact.js      # Handles contact form validation and confirmation
