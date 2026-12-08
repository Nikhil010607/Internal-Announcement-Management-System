# Internal Announcement Management System

## Project Overview

The Internal Announcement Management System is a web-based application designed to help organizations manage and share internal announcements efficiently.

The system provides two types of users: Admin and Employee.

- **Admin:** Can create, edit, delete, and manage announcements. Admins can also control announcement visibility.
- **Employee:** Can log in and view active announcements published by the Admin.

The system automatically filters expired announcements so employees can only view announcements that are active and visible.

## Project Objective

To develop a centralized announcement management platform that provides secure authentication, role-based access, and efficient communication within an organization.
## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- JavaScript
- JWT (JSON Web Token) Authentication
- bcryptjs for password hashing

### Database
- MongoDB Atlas
- Mongoose

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman
## Main Features

### Admin Features
- Secure Admin login.
- Create new announcements.
- Edit existing announcements.
- Delete announcements.
- Show or hide announcements.
- Search announcements by title.
- Filter announcements by status.
- View announcement statistics.

### Employee Features
- Secure Employee login.
- View active and visible announcements.
- Search announcements by title.
- View announcement expiry dates.
- Secure logout.

### Security Features
- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based access control.
- Protected backend API routes.
- Environment variables for sensitive configuration.

### Announcement Management
- Store announcements in MongoDB.
- Automatically filter expired announcements.
- Display only visible and active announcements to employees.
## Live Deployment

- **Frontend:** https://internal-announcement-management-sy-black.vercel.app/
- **Backend API:** https://internal-announcement-management-system.onrender.com

## GitHub Repository

- **Source Code:** https://github.com/Nikhil010607/Internal-Announcement-Management-System
## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new employee |
| POST | /api/auth/login | Login for Admin and Employee |

### Announcement APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/announcements/active | Get active announcements for employees |
| POST | /api/announcements | Create an announcement |
| GET | /api/announcements | Get all announcements |
| PUT | /api/announcements/:id | Update an announcement |
| DELETE | /api/announcements/:id | Delete an announcement |
| PATCH | /api/announcements/:id/visibility | Show or hide an announcement |

### Access Control

- Authentication APIs handle user registration and login.
- Employee announcement access requires a valid JWT and EMPLOYEE role.
- Admin announcement management requires a valid JWT and ADMIN role.
## Database Structure

### Users Collection

Stores Admin and Employee account information.

| Field | Description |
|---|---|
| name | User's name |
| email | User's email address |
| password | Hashed password |
| role | ADMIN or EMPLOYEE |

### Announcements Collection

Stores announcement information.

| Field | Description |
|---|---|
| title | Announcement title |
| description | Announcement details |
| expiryDate | Announcement expiry date |
| isVisible | Controls announcement visibility |
| createdBy | Reference to the Admin who created it |
| createdAt | Announcement creation timestamp |
| updatedAt | Last update timestamp |
## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Nikhil010607/Internal-Announcement-Management-System.git
cd Internal-Announcement-System
## Conclusion

The Internal Announcement Management System provides a centralized platform for managing organizational announcements.

It offers secure authentication, role-based access control, announcement management, automatic expiry filtering, and database persistence.

The application improves internal communication by allowing administrators to publish announcements and employees to access important updates efficiently.