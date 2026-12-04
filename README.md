# EventEase — Event Management System

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

A responsive, frontend-only college event discovery and registration web prototype built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **BCA – Applied Data Science & Analytics** at **MIT-ADT University, Pune**.

# EventEase — Event Management System

**Live Website:** [Open EventEase Demo](https://splendorous-lebkuchen-14fbe7.netlify.app)

---
## Team Members & Roles

| Member | Role | Assigned Files | Key Responsibilities |
| :--- | :--- | :--- | :--- |
| **Arya** | Team Leader & Home/CSS Lead | `index.html`, `css/style.css`, `js/home.js` | Project coordination, shared responsive stylesheet, navigation bar, hero banner, and featured events |
| **Rajshree** | Events & Data Lead | `events.html`, `js/data.js`, `js/events.js` | Event dataset structure, date/price formatters, category filter buttons, and expandable details panel |
| **Nikhil** | Registration & Logic Lead | `register.html`, `js/register.js` | Registration form, URL pre-selection, live fee calculator, input validation, and `localStorage` summary table |
| **Saniya** | About, Contact & Documentation Lead | `about.html`, `js/contact.js`, Project Report | About & Team page, validated contact enquiry form, system diagrams, SRS documentation, and testing |

### Detailed Role Breakdown
- **Member 1 — Arya (Team Leader | Home & CSS):** Led overall project structure and UI consistency; built the shared stylesheet (`css/style.css`), responsive navigation header, homepage layout (`index.html`), and featured events script (`js/home.js`).
- **Member 2 — Rajshree (Frontend Developer | Events Page & Data):** Designed the 8-event JavaScript dataset and formatting helpers (`js/data.js`), and built the category filter system and expandable event details view (`events.html`, `js/events.js`).
- **Member 3 — Nikhil (Frontend Developer | Registration Page):** Built the interactive registration workflow (`register.html`, `js/register.js`), including `?event=id` query pre-selection, automatic ticket fee calculation, form validation, and `localStorage` record persistence.
- **Member 4 — Saniya (Frontend Developer & Documentation Lead | About, Contact & Report):** Built the About & Team overview page (`about.html`), implemented contact form validation (`js/contact.js`), and prepared the SRS, system diagrams, test cases, and project report.
  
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

- **Member 3 — Nikhil (Frontend Developer | Registration Page):** Built the interactive registration workflow (`register.html`, `js/register.js`), including `?event=id` query pre-selection, automatic ticket fee calculation, form validation, and `localStorage` record persistence.
- **Member 4 — Saniya (Frontend Developer & Documentation Lead | About, Contact & Report):** Built the About & Team overview page (`about.html`), implemented contact form validation (`js/contact.js`), and prepared the SRS, system diagrams, test cases, and project report.
