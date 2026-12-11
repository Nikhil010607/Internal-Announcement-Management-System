# Announcement Management Module

## Overview

The Announcement Management Module is the core functionality of the Internal Announcement Management System. It allows administrators to create and manage company announcements and enables employees to view active announcements.

## 1. Create Announcements

Administrators can:
- Create new announcements.
- Enter announcement titles and descriptions.
- Set expiry dates.
- Publish announcements for employees.

## 2. View Announcements

- Administrators can retrieve all announcements, including hidden announcements.
- Employees can retrieve only active and visible announcements.
- Announcement data is stored in MongoDB.

## 3. Update Announcements

Administrators can edit existing announcements, including:
- Announcement title.
- Description.
- Expiry date.

## 4. Delete Announcements

Administrators can delete announcements that are no longer required.

## 5. Visibility Management

Administrators can change announcement visibility.

- Visible announcements are available to employees.
- Hidden announcements are not displayed in the employee dashboard.

## 6. Expiry Management

- Announcements contain an expiry date.
- Expired announcements are excluded from the employee announcement feed.
- The backend validates expiry dates when announcements are created or updated.

## 7. Backend API Endpoints

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/announcements` | Create announcement |
| GET | `/api/announcements` | Get all announcements |
| GET | `/api/announcements/active` | Get active announcements |
| PUT | `/api/announcements/:id` | Update announcement |
| DELETE | `/api/announcements/:id` | Delete announcement |
| PATCH | `/api/announcements/:id/visibility` | Change visibility |

## 8. Database

The system uses MongoDB with Mongoose.

The Announcement model stores announcement information, including:
- Title.
- Description.
- Expiry date.
- Visibility status.
- Creation and update information supported by the model.

## 9. Security

- JWT authentication protects announcement APIs.
- Role-based authorization restricts management operations to administrators.
- Employees are permitted to retrieve active announcements only.

## Files Used

- `backend/src/models/Announcement.js`
- `backend/src/controllers/announcementController.js`
- `backend/src/routes/announcementRoutes.js`
- `backend/src/middleware/authMiddleware.js`
- `frontend/src/pages/AdminDashboard.jsx`
- `frontend/src/pages/EmployeeDashboard.jsx`

## Conclusion

The Announcement Management Module provides a centralized way to manage internal company updates, control their visibility and expiry, and deliver relevant announcements to employees.