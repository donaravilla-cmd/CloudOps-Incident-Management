
# CloudOps – Incident Management System

CloudOps is a full-stack incident management application designed to help DevOps teams create, monitor, track, and resolve infrastructure incidents through a centralized dashboard.

## Project Overview

The application provides a centralized interface for managing operational incidents. Users can create incidents, assign them to teams, track priorities, update their status, search records, and delete resolved or unnecessary entries.

## Features

- Interactive incident dashboard
- Create new incidents
- View all reported incidents
- Update incident status
- Delete incidents
- Search incidents
- Priority classification: Low, Medium, High, Critical
- Status tracking: Open, In Progress, Resolved
- Automatic dashboard statistics
- MongoDB database integration
- Input validation and API error handling

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- Axios

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB Atlas
- Mongoose

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Code0 extension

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
│   ├── models/
│   │   └── Incident.js
│   ├── routes/
│   │   └── incidentRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CloudOps
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

### 3. Start the backend

```bash
npm run dev
```

The backend runs at:

http://localhost:5000

### 4. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

### 5. Start the frontend

```bash
npm run dev
```

Open:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/incidents | Create an incident |
| GET | /api/incidents | Retrieve all incidents |
| GET | /api/incidents/:id | Retrieve one incident |
| PUT | /api/incidents/:id | Update an incident |
| DELETE | /api/incidents/:id | Delete an incident |

## Testing

The following operations have been manually tested:

- Incident creation
- Incident retrieval
- Incident status update
- Incident deletion
- Dashboard statistics updates
- MongoDB integration

## Security

- Environment variables are used for database configuration.
- `.env` files are excluded from Git.
- Input validation is implemented using Mongoose schema rules.

## Future Enhancements

- User authentication and role-based access
- Incident assignment management
- Incident activity history
- Email notifications
- Infrastructure monitoring integration
- Analytics and reporting

## Author

Developed as a full-stack software development project.
