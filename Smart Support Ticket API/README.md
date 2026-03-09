# DevTrack – Full Stack Issue & Ticket Management System

---

**Full Name** : Durga Trivedi
**Email ID** : monikatrivedi211@gmail.com
**College Name** : G. H. Raisoni College of Engineering, Nagpur
**Selected Skill Track** : Java & API Development

---

## Problem Statement

Build a full stack issue and ticket management system with a Java Spring Boot backend REST API and a modern React frontend dashboard. The system should allow users to create, track, and manage tickets with support for status workflows, priority levels, user assignment, and commenting.

## Features

- **User Management** – Create and retrieve users with role-based identification
- **Ticket Management** – Full CRUD operations on support tickets
- **Status Workflow** – Track tickets through OPEN → IN_PROGRESS → RESOLVED → CLOSED
- **Priority Levels** – Classify tickets as LOW, MEDIUM, or HIGH priority
- **Ticket Assignment** – Assign tickets to specific users for accountability
- **Filtering** – Filter tickets by status, priority, or both
- **Commenting System** – Add and view comments on tickets for collaboration
- **Validation** – Input validation with meaningful error messages
- **Global Error Handling** – Consistent error responses across all endpoints
- **React Dashboard** – Modern, responsive UI with real-time data
- **Sample Data** – Pre-loaded seed data for immediate testing

## Tech Stack

### Backend

| Technology       | Purpose                    |
|-----------------|----------------------------|
| Java 17         | Programming language        |
| Spring Boot 3.2 | Application framework       |
| Spring Web      | REST API layer              |
| Spring Data JPA | Database access (ORM)       |
| H2 Database     | In-memory database          |
| Hibernate       | JPA implementation          |
| Lombok          | Boilerplate reduction       |
| Bean Validation | Request validation          |
| Maven           | Build and dependency tool   |

### Frontend

| Technology        | Purpose                      |
|------------------|------------------------------|
| React 18         | UI component library          |
| Vite             | Build tool and dev server     |
| JavaScript (ES6) | Programming language          |
| Axios            | HTTP client for API calls     |
| Bootstrap 5      | Responsive CSS framework      |
| Bootstrap Icons  | Icon library                  |

## Backend Architecture

Clean layered architecture following SOLID principles:

```
controller  →  service  →  repository  →  H2 Database
     ↑             ↑
    DTOs       entities
```

- **Controller** – REST endpoints, request validation
- **Service** – Business logic, transaction management
- **Repository** – Spring Data JPA interfaces
- **Entity** – JPA-mapped domain objects
- **DTO** – Request/response data transfer objects
- **Exception** – Global error handling with `@RestControllerAdvice`

## Frontend Architecture

Single-page React application with component-based architecture:

- **App.jsx** – Section routing via state, shared user data
- **Navbar** – Navigation between Dashboard, Users, and Tickets
- **DashboardCards** – Summary statistics with live data
- **UserForm / UserList** – User CRUD operations
- **TicketForm / TicketList** – Ticket management with filters and actions
- **CommentPanel** – View and add comments per ticket
- **api.js** – Centralized Axios service layer for all API calls

## Project Structure

```
devtrack/
├── pom.xml                                  # Maven build config
├── README.md
├── src/main/java/com/devtrack/
│   ├── DevTrackApplication.java             # Application entry point
│   ├── config/
│   │   ├── CorsConfig.java                  # CORS configuration for React
│   │   └── DataSeeder.java                  # Sample data loader
│   ├── controller/
│   │   ├── UserController.java
│   │   ├── TicketController.java
│   │   └── CommentController.java
│   ├── service/
│   │   ├── UserService.java
│   │   ├── TicketService.java
│   │   └── CommentService.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── TicketRepository.java
│   │   └── CommentRepository.java
│   ├── entity/
│   │   ├── User.java
│   │   ├── Ticket.java
│   │   └── Comment.java
│   ├── dto/
│   │   ├── request/
│   │   │   ├── CreateUserRequest.java
│   │   │   ├── CreateTicketRequest.java
│   │   │   ├── CreateCommentRequest.java
│   │   │   ├── UpdateStatusRequest.java
│   │   │   └── UpdatePriorityRequest.java
│   │   └── response/
│   │       ├── UserResponse.java
│   │       ├── TicketResponse.java
│   │       ├── CommentResponse.java
│   │       └── ErrorResponse.java
│   ├── enums/
│   │   ├── Priority.java
│   │   ├── Status.java
│   │   └── Role.java
│   └── exception/
│       ├── GlobalExceptionHandler.java
│       ├── ResourceNotFoundException.java
│       └── InvalidOperationException.java
├── src/main/resources/
│   └── application.properties
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── services/
        │   └── api.js
        └── components/
            ├── Navbar.jsx
            ├── DashboardCards.jsx
            ├── UserForm.jsx
            ├── UserList.jsx
            ├── TicketForm.jsx
            ├── TicketList.jsx
            └── CommentPanel.jsx
```

## How to Run

### Prerequisites

- Java 17 or higher
- Maven 3.8+
- Node.js 18+ and npm

### Backend

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd devtrack
   ```

2. **Build and run the backend**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. The API starts at **http://localhost:8080**

### Frontend

1. **Open a new terminal and navigate to frontend**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. The UI opens at **http://localhost:5173**

### Run on Replit

Simply click the **Run** button. The backend is configured to work out of the box. For the frontend, open the shell and run:
```bash
cd frontend && npm install && npm run dev
```

## H2 Database Console

Access the in-memory database directly for debugging:

| Property   | Value                           |
|-----------|----------------------------------|
| URL       | http://localhost:8080/h2-console |
| JDBC URL  | `jdbc:h2:mem:devtrackdb`         |
| Username  | `sa`                             |
| Password  | *(leave empty)*                  |

## API Endpoints

**Base URL:** `http://localhost:8080`

### User APIs

| Method | Endpoint           | Description       |
|--------|-------------------|-------------------|
| POST   | `/api/users`       | Create a new user |
| GET    | `/api/users`       | Get all users     |
| GET    | `/api/users/{id}`  | Get user by ID    |

### Ticket APIs

| Method | Endpoint                              | Description              |
|--------|--------------------------------------|--------------------------|
| POST   | `/api/tickets`                        | Create a new ticket      |
| GET    | `/api/tickets`                        | Get all tickets          |
| GET    | `/api/tickets/{id}`                   | Get ticket by ID         |
| PUT    | `/api/tickets/{id}/status`            | Update ticket status     |
| PUT    | `/api/tickets/{id}/priority`          | Update ticket priority   |
| PUT    | `/api/tickets/{id}/assign/{userId}`   | Assign ticket to a user  |
| GET    | `/api/tickets/filter?status=&priority=` | Filter tickets         |

### Comment APIs

| Method | Endpoint                              | Description                    |
|--------|--------------------------------------|--------------------------------|
| POST   | `/api/tickets/{ticketId}/comments`    | Add a comment to a ticket      |
| GET    | `/api/tickets/{ticketId}/comments`    | Get all comments for a ticket  |

## Frontend Features

- **Dashboard** – Summary cards showing total users, total tickets, open tickets, and resolved tickets with a recent tickets table
- **User Management** – Create users with name, email, and role; view all users in a styled table with role badges
- **Ticket Management** – Create tickets with title, description, category, priority, and creator; view all tickets with color-coded priority and status badges
- **Ticket Filters** – Filter tickets by status and/or priority with clear filter option
- **Ticket Actions** – Update status, update priority, and assign tickets via modals; action buttons are disabled for closed tickets
- **Comments** – View comments for any ticket in an expandable panel; add new comments with author selection
- **Error Handling** – User-friendly error messages for validation failures and API errors
- **Responsive Design** – Works on desktop, tablet, and mobile

## Sample Request Bodies

### Create User

```http
POST /api/users
Content-Type: application/json
```
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "role": "DEVELOPER"
}
```

### Create Ticket

```http
POST /api/tickets
Content-Type: application/json
```
```json
{
  "title": "Payment gateway timeout",
  "description": "The payment gateway is timing out intermittently during peak hours, causing failed transactions.",
  "category": "Bug",
  "priority": "HIGH",
  "createdBy": 1
}
```

### Add Comment

```http
POST /api/tickets/1/comments
Content-Type: application/json
```
```json
{
  "message": "I can reproduce this issue on staging. Checking the gateway logs now.",
  "authorId": 2
}
```

### Update Ticket Status

```http
PUT /api/tickets/1/status
Content-Type: application/json
```
```json
{
  "status": "IN_PROGRESS"
}
```

### Update Ticket Priority

```http
PUT /api/tickets/1/priority
Content-Type: application/json
```
```json
{
  "priority": "MEDIUM"
}
```

### Assign Ticket to User

```http
PUT /api/tickets/1/assign/2
```

### Filter Tickets

```http
GET /api/tickets/filter?status=OPEN&priority=HIGH
```

## Pre-Loaded Test Data

The application ships with seed data so you can start testing immediately:

**Users:**
| ID | Name            | Email              | Role      |
|----|----------------|--------------------|-----------|
| 1  | Alice Johnson   | alice@devtrack.com | DEVELOPER |
| 2  | Bob Smith       | bob@devtrack.com   | QA        |
| 3  | Carol Williams  | carol@devtrack.com | MANAGER   |
| 4  | Dave Brown      | dave@devtrack.com  | ADMIN     |

**Tickets:**
| ID | Title                              | Status      | Priority |
|----|------------------------------------|-------------|----------|
| 1  | Login page returns 500 error       | OPEN        | HIGH     |
| 2  | Add dark mode support              | IN_PROGRESS | MEDIUM   |
| 3  | Optimize dashboard query performance | OPEN      | HIGH     |
| 4  | Update user documentation          | RESOLVED    | LOW      |
| 5  | Fix CSV export encoding issue      | CLOSED      | MEDIUM   |

## Business Rules

- New tickets are automatically assigned status **OPEN**
- **CLOSED** tickets cannot be modified (status, priority, or assignment)
- Duplicate user emails are not allowed
- All required fields are validated with meaningful error messages
- Proper HTTP status codes are returned (201, 200, 400, 404)

## Error Response Format

All errors return a consistent JSON structure:

```json
{
  "timestamp": "2026-03-09T10:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Ticket not found with id: 999",
  "path": "/api/tickets/999"
}
```

Validation errors include field-level details:

```json
{
  "timestamp": "2026-03-09T10:30:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "One or more fields have invalid values",
  "path": "/api/tickets",
  "validationErrors": {
    "title": "Title is required",
    "description": "Description must be between 10 and 2000 characters"
  }
}
```

## Future Enhancements

- **Authentication & Authorization** – Spring Security with JWT tokens
- **Pagination & Sorting** – Paginated list endpoints for large datasets
- **Full-Text Search** – Search tickets by title and description
- **File Attachments** – Upload files and screenshots to tickets
- **Email Notifications** – Notify users on ticket assignment and status changes
- **Audit Logging** – Track all changes with who/when/what details
- **Docker Support** – Containerized deployment with Docker Compose
- **PostgreSQL** – Production-grade database migration
- **API Documentation** – Swagger/OpenAPI integration
- **Rate Limiting** – API throttling for production use

---

*Built with Spring Boot and React as part of a Java & API Development assessment.*
