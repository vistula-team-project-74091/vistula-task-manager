# Task Manager

A simple online task manager created for the **Team Project – IT** practical assignment. It uses HTML, CSS, and JavaScript, with Supabase providing the database and REST API.

## Student

- **Vistula student ID:** 74091

## Links

- **Live application:** https://vistula-team-project-74091.github.io/vistula-task-manager/
- **GitHub repository:** https://github.com/vistula-team-project-74091/vistula-task-manager
- **Team Contribution page:** https://vistula-team-project-74091.github.io/vistula-task-manager/contribution.html

The Team Contribution page is to be added by another student through a Pull Request, as required by the assignment.

## Features

- Display tasks saved in the database.
- Add tasks with a title and description.
- Edit existing tasks.
- Mark tasks complete or incomplete.
- Delete tasks.
- Display status and error messages.

Tasks are stored in a Supabase `tasks` table and remain available after the page is refreshed.

## Technologies

- HTML
- CSS
- JavaScript
- Git and GitHub
- GitHub Pages
- Supabase PostgreSQL and REST API

## Project files

- `index.html` — main Task Manager page.
- `app.js` — task operations and Supabase REST API requests.
- `style.css` — page styling.
- `config.json` — Supabase project URL, publishable key, and table name.

## Configuration and security

The application uses the public Supabase publishable key in `config.json`. It must **not** contain a Supabase Secret key, service-role key, or database password. The Supabase project should use demonstration data and appropriate Row Level Security policies for this public application.

## Running the application

The application is deployed with GitHub Pages from the root of the `main` branch. Open the live application link above to use it; no installation or login is required.

Screenshots below showing Adding,Completing,Deleting and editing tasks. 


## Pull Request practice

This change demonstrates the pull request workflow.
