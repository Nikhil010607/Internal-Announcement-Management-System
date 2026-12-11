# Employee Dashboard Module

## Overview

The Employee Dashboard is the employee-facing interface of the Internal Announcement Management System. It allows authenticated employees to view and read company announcements published by administrators.

## 1. Employee Authentication

- Employees can register using the registration page.
- Registered employees can log in using their credentials.
- JWT authentication is used for protected API requests.
- Only authenticated employees can access the active announcement endpoint.

## 2. Dashboard Features

- View active company announcements.
- Search announcements by relevant text.
- Sort announcements.
- Switch between available grid and list views.
- Refresh the announcement list.
- Select an announcement to read its full details.
- Log out securely.

## 3. Active Announcement Display

The employee dashboard retrieves announcements through the backend API.

The active announcement endpoint returns announcements that:
- Are marked as visible.
- Have not passed their expiry date.

Hidden and expired announcements are not displayed in the employee announcement feed.

## 4. Backend Integration

The frontend communicates with the backend using Axios.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/announcements/active` | Retrieve active announcements |

The request uses a JWT Bearer token for authentication.

## 5. Security

- Employees must log in before accessing protected announcement data.
- JWT middleware verifies the authentication token.
- Role-based authorization restricts the active announcement endpoint to employees.
- Employees cannot access admin-only announcement management APIs.

## 6. Files Used

- `frontend/src/pages/EmployeeDashboard.jsx`
- `frontend/src/pages/EmployeeDashboard.css`
- `frontend/src/pages/Login.jsx`
- `frontend/src/services/api.js`
- `backend/src/controllers/announcementController.js`
- `backend/src/routes/announcementRoutes.js`
- `backend/src/middleware/authMiddleware.js`

## Conclusion

The Employee Dashboard provides a simple and secure interface for employees to stay informed about company announcements and updates.