# Student Management System

Full-stack CRUD app: React + Spring Boot + MySQL

## Features
Add, view, edit, delete and search students, with pagination, validation and error handling.

## Tech stack
- Frontend: React, Axios, React Router (Vite)
- Backend: Java, Spring Boot, Spring Data JPA, Hibernate
- Database: MySQL

## How to run
1. Create the database: `CREATE DATABASE student_db;`
2. Set the environment variable `DB_PASSWORD` to your MySQL password.
3. Backend: run `DemoApplication` (port 8080), or run `mvnw spring-boot:run` inside `backend`.
4. Frontend: inside `frontend` run `npm install` and then `npm run dev` (port 5173).

## API endpoints
| Method | URL | Description |
|---|---|---|
| GET | /api/students?q=&page=0&size=5 | List and search |
| GET | /api/students/{id} | Get one student |
| POST | /api/students | Add a student |
| PUT | /api/students/{id} | Update a student |
| DELETE | /api/students/{id} | Delete a student |