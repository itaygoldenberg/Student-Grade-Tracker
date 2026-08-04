<div align="center">

# Student Grade Tracker

**A simple classroom dashboard for recording students and monitoring the class average.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_Tracker-2563eb?style=for-the-badge&logo=githubpages&logoColor=white)](https://itaygoldenberg.github.io/Student-Grade-Tracker/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111)](https://developer.mozilla.org/docs/Web/JavaScript)

</div>

## Overview

Student Grade Tracker is a lightweight frontend application for maintaining a classroom grade list. It validates each record, renders the class roster dynamically and recalculates the average whenever the saved data changes.

## Features

- Add a student's first name, last name and grade.
- Validate names and grades before adding a record.
- Restrict grades to the supported `0-100` range.
- Display every student in a clear table.
- Recalculate and present the current class average.
- Remove individual student records.
- Persist the roster with browser `localStorage`.
- Run entirely in the browser with no backend.

## Data Flow

```text
Student form -> validation -> saved roster -> localStorage -> table and average
```

## Tech Stack

| Technology | Role |
|---|---|
| HTML5 | Student form and roster table |
| CSS3 | Responsive classroom dashboard styling |
| JavaScript | Validation, average calculation and rendering |
| Web Storage API | Persistent student records |

## Project Structure

```text
Student-Grade-Tracker/
|-- index.html     Tracker interface
|-- style.css      Layout and visual styling
|-- main.js        Student and grade logic
`-- README.md      Project documentation
```

## Run Locally

```bash
git clone https://github.com/itaygoldenberg/Student-Grade-Tracker.git
cd Student-Grade-Tracker
```

Open `index.html` in a browser. No installation or API configuration is required.

## Author

Built by **Itay Goldenberg**.

[GitHub](https://github.com/itaygoldenberg) | [LinkedIn](https://www.linkedin.com/in/itay-goldenberg/)
