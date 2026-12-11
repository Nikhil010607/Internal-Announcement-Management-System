# Authentication and Authorization Module

## Overview

The Internal Announcement Management System uses JWT-based authentication to securely authenticate users and control access to protected resources.

The system supports two user roles:

- **ADMIN** – manages company announcements.
- **EMPLOYEE** – views active announcements.

## 1. User Registration

The registration functionality is implemented in `authController.js`.

- Accepts name, email and password.
- Validates required fields.
- Checks whether the email is already registered.
- Creates a new user account.
- Assigns the `EMPLOYEE` role by default.
- Returns a registration success response.

Public registration does not allow users to assign themselves the ADMIN role.

## 2. User Login

The login functionality authenticates registered users.

- Accepts email and password.
- Searches for the registered user.
- Compares the submitted password with the stored password hash.
- Rejects invalid credentials.
- Generates a JWT after successful authentication.

## 3. JWT Authentication

The system uses the `jsonwebtoken` package.

The token contains:
- User ID
- User role

Token expiration: **1 day**

The frontend uses the returned token when accessing protected backend APIs.

## 4. Password Security

Passwords are handled through the User model, which provides password comparison functionality. Password hashing is implemented in the user model.

## 5. Role-Based Authorization

| Role | Permissions |
|---|---|
| ADMIN | Create, view, update, delete and manage announcement visibility |
| EMPLOYEE | View active announcements |

Backend middleware verifies the JWT and checks the user's role before allowing access to protected endpoints.

## 6. Error Handling

The authentication controller handles:
- Missing registration fields.
- Duplicate email addresses.
- Missing login credentials.
- Invalid email or password.
- Registration and login failures.

## Files Used

- `src/controllers/authController.js`
- `src/models/user.js`
- `src/middleware/authMiddleware.js`
- `src/routes/authRoutes.js`

## Conclusion

The authentication module provides secure user registration, login, JWT-based authentication and role-based access control for the Internal Announcement Management System.