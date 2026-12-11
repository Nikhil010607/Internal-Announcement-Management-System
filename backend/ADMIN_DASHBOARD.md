# Admin Dashboard Module

## Overview

The Admin Dashboard is the administrative interface of the Internal Announcement Management System. It allows authorized administrators to manage company announcements from a central workspace.

## 1. Admin Authentication

- Administrators log in using their registered admin credentials.
- JWT authentication is used to access protected APIs.
- Only users with the `ADMIN` role can access announcement management endpoints.

## 2. Dashboard Overview

The dashboard provides an overview of announcement information, including:

- Total announcements.
- Visible announcements.
- Hidden announcements.
- Expired announcements.

## 3. Announcement Management

Administrators can:

- Create new announcements.
- View all announcements.
- Edit existing announcements.
- Delete announcements.
- Change announcement visibility.

## 4. Search and Display

The dashboard supports:

- Searching announcements.
- Filtering announcement status.
- Sorting announcement records.
- Available grid and list views.
- Refreshing announcement data.

## 5. Backend Integration

The Admin Dashboard communicates with the Express REST API through Axios.

Admin-only endpoints include:

| Method | Endpoint | Function |
|---|---|---|
| POST | `/api/announcements` | Create announcement |
| GET | `/api/announcements` | Retrieve all announcements |
| PUT | `/api/announcements/:id` | Update announcement |
| DELETE | `/api/announcements/:id` | Delete announcement |
| PATCH | `/api/announcements/:id/visibility` | Change visibility |

## 6. Security

- JWT verification protects restricted API requests.
- Role-based authorization restricts management operations to administrators.
- Employees cannot access admin-only announcement management APIs.

## Files Used

- `frontend/src/pages/AdminDashboard.jsx`
- `frontend/src/pages/AdminDashboard.css`
- `frontend/src/services/api.js`
- `backend/src/controllers/announcementController.js`
- `backend/src/routes/announcementRoutes.js`
- `backend/src/middleware/authMiddleware.js`

## Conclusion

The Admin Dashboard provides centralized control over company announcements and ensures that only authorized administrators can manage announcement content.