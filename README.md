# The 13 Colonies Map Quiz

<img width="710" height="644" alt="image" src="https://github.com/user-attachments/assets/34d7d1fa-d01f-4938-9e33-45038e096869" />


An interactive 13 Colonies geography quiz built with HTML, CSS, and JavaScript. Players type the names of all 13 colonies while numbered pins highlight on the map, track their completion time, save their best time locally, and check or reveal answers.

## Features

- **Interactive Map:** Focusing on any colony input highlights its matching numbered pin (`1`–`13`) on the map.
- **Timer & Best Time:** Starts automatically when you begin typing and saves your fastest time in `localStorage`.
- **Answer Check & Reveal:** Grades responses case-insensitively with `✔` and `✖` indicators, displays corrections for missed colonies, calculates a percentage grade, and includes **Reset Quiz** and **Show Answers** controls.

## Project Structure

- `index.html` — Page structure, map pins, colony input rows, buttons, and score/timer display.
- `styling.css` — Layout, responsive sizing, pin positioning, `.map-pin.active` highlighting, and status icons.
- `functions.js` — Quiz logic, focus/blur pin highlighting, timer and `localStorage` best-time tracking, grading, reset, and answer reveal.
- `map.jpg` — Blank map image of the 13 colonies.

## Running Locally

1. Clone or download the repository (`Hackclub-Voyage-13-Colonies-Quiz`).
2. Keep `index.html`, `styling.css`, `functions.js`, and `map.jpg` in the same folder.
3. Open `index.html` in your web browser.

## AI Use

1. I used AI in order to figure out which coordinate point percentages I had to place my pins on the map in order to line up.

## How to run on browser

1. Visit GitHub Pages site (`https://samarthashok20-ui.github.io/Hackclub-Voyage-13-Colonies-Quiz/`).
