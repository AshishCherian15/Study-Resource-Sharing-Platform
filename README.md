# Study Resource Sharing Platform

A full-stack web platform where students can upload, share, search, download, and manage study materials such as notes, PDFs, and useful links.

## Features

- User signup and login with session-based authentication
- Basic user profile fields: name, email, and department
- Upload study resources as files or links
- Add title, subject, and description to each resource
- Browse and search resources by subject or keyword
- Download file uploads or open shared links instantly
- Admin dashboard for reviewing and removing inappropriate or duplicate resources
- Responsive UI designed for desktop and mobile

## Tech Stack

- Front end: HTML, CSS, JavaScript, EJS
- Back end: Node.js, Express.js
- Database: MongoDB with Mongoose
- File handling: Multer for local uploads
- Authentication: express-session + bcryptjs

## Project Structure

- `app.js` - Express app setup and routing
- `config/db.js` - MongoDB connection
- `models/` - User and resource schemas
- `controllers/` - Auth, resource, and admin logic
- `routes/` - Route definitions
- `views/` - Server-rendered pages
- `public/` - Styles and client-side JavaScript
- `uploads/` - Local file storage for uploaded resources

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create an `.env` file from `.env.example` and set your values.

3. Start MongoDB locally or provide a cloud connection string in `MONGODB_URI`.

4. Seed the admin account:
   ```bash
   npm run seed:admin
   ```

5. Run the app:
   ```bash
   npm run dev
   ```

6. Open the app in your browser at `http://localhost:3000`.

## Environment Variables

- `PORT` - server port
- `MONGODB_URI` - MongoDB connection string
- `SESSION_SECRET` - session signing secret
- `ADMIN_EMAIL` - email assigned admin access during signup and seed
- `ADMIN_PASSWORD` - password used by the admin seed script
- `ADMIN_NAME` - optional admin display name
- `ADMIN_DEPARTMENT` - optional admin department

## Live Demo

No live demo is deployed yet. Add the hosted URL here after deployment.
