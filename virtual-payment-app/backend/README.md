# Virtual Payment Application

## Overview
The Virtual Payment Application is a web-based platform that allows users to register, log in, and manage their accounts securely. This application is built using Node.js for the backend and React for the frontend.

## Project Structure
The project is organized into two main directories: `backend` and `client`.

### Backend
- **src/**: Contains the source code for the backend application.
  - **controllers/**: Contains the logic for handling requests.
    - `authController.js`: Handles user registration and login.
    - `userController.js`: Manages user-related operations.
  - **models/**: Defines the data models.
    - `user.js`: Defines the user model and schema.
  - **routes/**: Contains the API routes.
    - **v1/API/**: Versioned API routes.
      - `auth.js`: Routes for authentication (registration and login).
      - `users.js`: Routes for user management.
  - **migrations/**: Contains SQL migration files.
    - `create_user_table.sql`: SQL script to create the user table.
  - **config/**: Configuration files.
    - `db.js`: Database connection configuration.
  - **middleware/**: Middleware functions for authentication.
    - `authMiddleware.js`: Verifies JWT tokens for protected routes.
- `package.json`: Lists dependencies and scripts for the backend.
- `.env.example`: Example environment variables for configuration.
- `README.md`: Documentation for the backend application.

### Client
- **src/**: Contains the source code for the React frontend application.
  - `index.js`: Entry point for the React application.
  - `App.js`: Main application component.
  - **pages/**: Contains page components.
    - `Register.js`: Registration page component.
    - `Login.js`: Login page component.
  - **components/**: Reusable components.
    - `AuthForm.js`: Component for handling user input.
    - `Header.js`: Navigation and branding component.
  - **services/**: API call functions.
    - `api.js`: Functions for making API requests.
  - **styles/**: CSS styles for the application.
    - `app.css`: Styles for the React application.
- `package.json`: Lists dependencies and scripts for the frontend.

## Setup Instructions
1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd virtual-payment-app
   ```

2. **Backend Setup**:
   - Navigate to the backend directory:
     ```
     cd backend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Create a `.env` file based on `.env.example` and configure your database credentials.
   - Run migrations to set up the database:
     ```
     npm run migrate
     ```
   - Start the backend server:
     ```
     npm start
     ```

3. **Frontend Setup**:
   - Navigate to the client directory:
     ```
     cd client
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Start the React application:
     ```
     npm start
     ```

## Usage
- Access the backend API at `http://localhost:5000/v1/API/`.
- Access the frontend application at `http://localhost:3000/`.

## Documentation
For detailed API documentation, refer to the `docs/api-endpoints.pdf`. For a simulation of the authentication workflow, see `docs/auth-simulation.pptx`. The Software Requirements Specification can be found in `docs/SRS.pdf`.

## Testing
Unit tests for the backend and frontend can be found in the `tests` directory. Run tests using:
```
npm test
```

## License
This project is licensed under the MIT License.