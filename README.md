# CloudOps – Incident Management System

CloudOps is a full-stack MERN application designed to help DevOps teams create, monitor, track, and resolve infrastructure incidents through a centralized dashboard.

## Project Overview

CloudOps provides a centralized interface for managing operational incidents. Users can report incidents, assign them, track their priorities, update their status, search records, and delete incidents.

The application includes a React frontend, an Express REST API, and MongoDB for persistent data storage.
## Application Screenshot
## Application Screenshots

### Dashboard
![CloudOps Dashboard](screenshots/dashboard.png)

### Create Incident
![Create Incident](screenshots/create-incident.png)

### Incident Created Successfully
![Incident Created](screenshots/incident-created.png)

### Incident Status Update
![Status Update](screenshots/incident-status-update.png)

### Incident Management
![Incident Management](screenshots/incident-management.png)

## Features

- Interactive incident management dashboard
- Create and view incidents
- Update incident status
- Delete incidents
- Search incidents
- Priority classification: Low, Medium, High, Critical
- Status tracking: Open, In Progress, Resolved
- Automatic dashboard statistics
- MongoDB Atlas integration
- Request validation and field allowlisting
- MongoDB ObjectId validation
- Centralized API error handling
- Safe error responses
- Backend regression tests

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| HTTP Client | Axios |
| Testing | Node.js built-in test runner |
| Development Tools | Visual Studio Code, Git, GitHub, CodeZero |

## Project Structure

```text
CloudOps/
├── client/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── incidentController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── incidentValidation.js
│   ├── models/
│   │   └── Incident.js
│   ├── routes/
│   │   └── incidentRoutes.js
│   ├── test/
│   │   └── incidentApi.test.js
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/donaravilla-cmd/CloudOps-Incident-Management.git
cd CloudOps-Incident-Management
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

Use the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB placeholder with your own connection string. Never commit your actual `.env` file or database credentials.

### 4. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs at:

http://localhost:5000

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the application at:

http://localhost:5173

## API Endpoints

Base URL: `http://localhost:5000/api/incidents`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/incidents` | Create an incident |
| GET | `/api/incidents` | Retrieve all incidents |
| GET | `/api/incidents/:id` | Retrieve one incident |
| PUT | `/api/incidents/:id` | Update an incident |
| DELETE | `/api/incidents/:id` | Delete an incident |

### API Validation and Error Handling

The backend implements:

- Allowlisting of accepted incident fields.
- Validation of required fields and data types.
- Priority and status validation.
- String length and whitespace validation.
- MongoDB ObjectId validation.
- Rejection of unexpected request fields.
- Centralized Express error-handling middleware.
- Safe error responses without exposing internal database details.
- JSON request body size limit.

## Testing

Run the backend regression tests from the project root:

```bash
npm test
```

The test suite uses the Node.js built-in test runner.

### Verified test results

| Test case | Result |
|---|---|
| Valid incident creation | Passed |
| Unknown and invalid fields | Passed |
| Invalid MongoDB IDs | Passed |
| Malformed JSON handling | Passed |
| Safe database error responses | Passed |
| Mongoose model validation | Passed |

**Latest test result: 6 passed, 0 failed.**

The frontend and backend were also manually tested for incident creation, status updates, searching, deletion, and dashboard statistics.

## CodeZero Development Activities

CodeZero was used during development to assist with the following activities:

1. Project architecture analysis and review.
2. Backend code review and validation assessment.
3. Frontend code review and usability assessment.
4. Full-stack bug detection and reproduction analysis.
5. Backend testing strategy and regression test planning.
6. Backend validation and error-handling implementation.

CodeZero-generated changes were reviewed and tested before committing.

## Security Considerations

- Database configuration is stored in environment variables.
- `.env` files are excluded from Git.
- Request fields are explicitly validated.
- Unexpected fields are rejected.
- Internal database error details are not returned to API clients.

Authentication and role-based authorization are not currently implemented.

## Future Enhancements

- User authentication and role-based access control
- Advanced incident assignment
- Incident activity history
- Email notifications
- Infrastructure monitoring integration
- Analytics and reporting

## Author

Developed as a full-stack software development project.

**Repository:** https://github.com/donaravilla-cmd/CloudOps-Incident-Management