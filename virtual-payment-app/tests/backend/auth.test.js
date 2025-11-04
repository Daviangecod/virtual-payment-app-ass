const request = require('supertest');
const app = require('../../src/server'); // Adjust the path as necessary
const db = require('../../src/config/db'); // Adjust the path as necessary

describe('Authentication Endpoints', () => {
    beforeAll(async () => {
        await db.connect(); // Connect to the database before tests
    });

    afterAll(async () => {
        await db.close(); // Close the database connection after tests
    });

    describe('POST /v1/API/auth/register', () => {
        it('should register a new user', async () => {
            const newUser = {
                firstname: 'John',
                lastname: 'Doe',
                email: 'john.doe@example.com',
                number: '1234567890',
                password: 'password123',
                address: '123 Main St'
            };

            const response = await request(app)
                .post('/v1/API/auth/register')
                .send(newUser)
                .expect(201);

            expect(response.body).toHaveProperty('message', 'User registered successfully');
            expect(response.body).toHaveProperty('user');
            expect(response.body.user).toHaveProperty('email', newUser.email);
        });

        it('should return 400 for duplicate email', async () => {
            const duplicateUser = {
                firstname: 'Jane',
                lastname: 'Doe',
                email: 'john.doe@example.com',
                number: '0987654321',
                password: 'password123',
                address: '456 Elm St'
            };

            const response = await request(app)
                .post('/v1/API/auth/register')
                .send(duplicateUser)
                .expect(400);

            expect(response.body).toHaveProperty('error', 'Email already exists');
        });
    });

    describe('POST /v1/API/auth/login', () => {
        it('should login an existing user', async () => {
            const userCredentials = {
                email: 'john.doe@example.com',
                password: 'password123'
            };

            const response = await request(app)
                .post('/v1/API/auth/login')
                .send(userCredentials)
                .expect(200);

            expect(response.body).toHaveProperty('message', 'Login successful');
            expect(response.body).toHaveProperty('token');
        });

        it('should return 401 for invalid credentials', async () => {
            const invalidCredentials = {
                email: 'john.doe@example.com',
                password: 'wrongpassword'
            };

            const response = await request(app)
                .post('/v1/API/auth/login')
                .send(invalidCredentials)
                .expect(401);

            expect(response.body).toHaveProperty('error', 'Invalid credentials');
        });
    });
});