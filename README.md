# Gym App

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)

## Short description

A workout generator built with React, Vite, and Tailwind CSS. It puts together a workout from a set of exercises and presents it as a set of exercise cards on a simple landing page.

## Technologies

React, Vite, Tailwind CSS, JavaScript (ES6+)

## Features

- A hero landing section introducing the app
- A generator that builds a workout from a local exercise dataset
- Individual exercise cards showing each exercise in the generated workout
- Reusable UI building blocks (button, section wrapper) shared across the page

## The process

The app is split into small, focused components (Hero, Generator, Workout, ExerciseCard) rather than one large page, with the exercise data and the logic for putting a workout together kept separate in the utils folder. That separation made it possible to work on the generation logic and the presentation independently, and to restyle the cards without touching how a workout is actually generated.

## What I learned

- Structuring a React app into small, reusable components with a clear single responsibility each
- Keeping data and business logic in plain utility modules, separate from components
- Building a utility-first layout and styling workflow with Tailwind CSS
- Using Vite for a fast local dev server and build setup

## How it can be improved

- Let users filter the generated workout by muscle group, equipment, or difficulty
- Persist a generated workout so it's still there after a page refresh
- Add animations when a new workout is generated
- Add a way to save favorite workouts

## How to run the project

1. Clone the repo and run `npm install`
2. Run `npm run dev` to start the Vite dev server
3. Open the local URL shown in the terminal
