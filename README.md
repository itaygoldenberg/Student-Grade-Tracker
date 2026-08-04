<p align="center">
  <img src="./docs/readme-banner.svg" alt="Student Grade Tracker animated project banner" width="100%" />
</p>

<p align="center">
  <a href="https://itaygoldenberg.github.io/Student-Grade-Tracker/"><img src="./docs/actions/primary.svg" alt="Open the live Student Grade Tracker application" width="250" /></a>
  <a href="https://github.com/itaygoldenberg/Student-Grade-Tracker"><img src="./docs/actions/source.svg" alt="View Student Grade Tracker source code" width="250" /></a>
  <a href="https://www.linkedin.com/in/itay-goldenberg/"><img src="./docs/actions/linkedin.svg" alt="Connect with Itay Goldenberg on LinkedIn" width="250" /></a>
</p>

<p align="center">
  <a href="#overview">Overview</a>&nbsp;&middot;&nbsp;
  <a href="#features">Features</a>&nbsp;&middot;&nbsp;
  <a href="#workflow">Workflow</a>&nbsp;&middot;&nbsp;
  <a href="#technology">Technology</a>&nbsp;&middot;&nbsp;
  <a href="#running-locally">Local setup</a>
</p>

> [!NOTE]
> A browser-based classroom dashboard focused on validation, derived statistics and persistent state.

## Overview

Student Grade Tracker is a lightweight classroom dashboard for recording student names and grades in a clear roster.

The application validates every record, renders the table dynamically and recalculates the class average whenever the dataset changes.

<table><tr><td align="center" width="25%"><strong>0-100</strong><br /><sub>grade range</sub></td><td align="center" width="25%"><strong>VALID</strong><br /><sub>student input</sub></td><td align="center" width="25%"><strong>AVG</strong><br /><sub>class result</sub></td><td align="center" width="25%"><strong>LOCAL</strong><br /><sub>saved roster</sub></td></tr></table>

| Project detail | Implementation |
|---|---|
| Record | First name, last name and grade |
| Validation | Name checks and 0-100 grade range |
| Summary | Live student count and class average |
| Persistence | localStorage-backed roster |

## Contents

- [Overview](#overview)
- [Features](#features)
- [Workflow](#workflow)
- [Technology](#technology)
- [Project structure](#project-structure)
- [Running locally](#running-locally)
- [Operational notes](#operational-notes)
- [Author](#author)

## Features

### Validated records

Student names and grades are checked before a record enters the roster. Grades are constrained to the supported 0-100 range.

### Live classroom summary

The class average is derived from the current roster and updates automatically when records are added or removed.

### Persistent roster

Saved students are restored from localStorage when the browser returns to the application.

## Workflow

<p align="center">
  <img src="./docs/workflow.svg" alt="Student Grade Tracker animated application workflow" width="100%" />
</p>

## Technology

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js" alt="Student Grade Tracker primary technology logos" />
</p>

| Technology | Role |
|---|---|
| HTML5 | Student form and roster table |
| CSS3 | Responsive classroom dashboard |
| JavaScript | Validation, averages and rendering |
| Web Storage API | Persistent student records |

## Project structure

```text
Student-Grade-Tracker/
|-- index.html     Tracker interface
|-- style.css      Classroom dashboard styling
|-- main.js        Student and grade logic
|-- docs/          README-only visual assets
`-- README.md      Project documentation
```

## Running locally

```bash
git clone https://github.com/itaygoldenberg/Student-Grade-Tracker.git
cd Student-Grade-Tracker
```

Open `index.html` in a browser. No installation or API configuration is required.

## Operational notes

- The tracker stores records only in the current browser.
- Clearing site storage removes the saved roster.

## Author

<p align="center">
  <strong>Itay Goldenberg</strong><br />
  Full Stack Developer Student
</p>

<p align="center">
  <a href="https://github.com/itaygoldenberg"><img src="./docs/actions/github.svg" alt="Itay Goldenberg on GitHub" width="250" /></a>
  <a href="https://www.linkedin.com/in/itay-goldenberg/"><img src="./docs/actions/linkedin.svg" alt="Itay Goldenberg on LinkedIn" width="250" /></a>
</p>
