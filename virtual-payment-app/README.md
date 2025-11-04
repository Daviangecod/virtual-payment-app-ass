# Virtual Payment Application

## Overview
The Virtual Payment Application is a full-stack application that provides a secure platform for user registration and authentication. It consists of a backend built with Node.js and Express, and a frontend developed using React. This application allows users to register, log in, and manage their profiles.

## Project Structure
```
virtual-payment-app
├── backend
│   ├── src
│   │   ├── server.js
│   │   ├── routes
│   │   │   └── v1
│   │   │       └── API
│   │   │           ├── auth.js
│   │   │           └── users.js
│   │   ├── controllers
│   │   │   ├── authController.js
│   │   │   └── userController.js
│   │   ├── models
│   │   │   └── user.js
│   │   ├── migrations
│   │   │   └── create_user_table.sql
│   │   ├── config
│   │   │   └── db.js
│   │   └── middleware
│   │       └── authMiddleware.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
├── client
│   ├── package.json
│   ├── public
│   │   └── index.html
│   └── src
│       ├── index.js
│       ├── App.js
│       ├── pages
│       │   ├── Register.js
│       │   └── Login.js
│       ├── components
│       │   ├── AuthForm.js
│       │   └── Header.js
│       ├── services
│       │   └── api.js
│       └── styles
│           └── app.css
├── docs
│   ├── api-endpoints.pdf
│   ├── auth-simulation.pptx
│   ├── SRS.pdf
│   ├── postman
│   │   └── virtual-payment.postman_collection.json
│   └── httpie
│       └── httpie_commands.sh
├── tests
│   ├── backend
│   │   └── auth.test.js
│   └── client
│       └── auth.test.js
├── .gitignore
├── package.json
└── README.md
```

## Backend
The backend is responsible for handling user authentication and data management. It includes the following key components:

- **Server**: The entry point of the application located in `backend/src/server.js`.
- **Routes**: Defined in `backend/src/routes/v1/API/auth.js` for authentication and `backend/src/routes/v1/API/users.js` for user-related operations.
- **Controllers**: Logic for handling requests is implemented in `backend/src/controllers/authController.js` and `backend/src/controllers/userController.js`.
- **Models**: The user model is defined in `backend/src/models/user.js`, which interacts with the database.
- **Database**: Configuration for the MySQL database is found in `backend/src/config/db.js`, and migrations are handled in `backend/src/migrations/create_user_table.sql`.

## Frontend
The frontend is built using React and provides a user interface for registration and login. Key components include:

- **Main Application**: The entry point is `client/src/index.js`, and the main component is defined in `client/src/App.js`.
- **Pages**: Registration and login pages are implemented in `client/src/pages/Register.js` and `client/src/pages/Login.js`.
- **Components**: Reusable components like `AuthForm.js` and `Header.js` are located in `client/src/components/`.

## Documentation
Documentation for the API endpoints, authentication simulation, and Software Requirements Specification (SRS) can be found in the `docs` directory.

## Setup Instructions
1. Clone the repository.
2. Navigate to the `backend` directory and run `npm install` to install backend dependencies.
3. Create a `.env` file based on `.env.example` and configure your database credentials.
4. Run database migrations using the SQL script provided.
5. Start the backend server with `npm start`.
6. Navigate to the `client` directory and run `npm install` to install frontend dependencies.
7. Start the React application with `npm start`.

## Testing
Unit tests for both backend and frontend are located in the `tests` directory. Use appropriate testing frameworks to run the tests.

## Conclusion
This Virtual Payment Application provides a robust solution for user authentication and management, leveraging modern web technologies for a seamless user experience.