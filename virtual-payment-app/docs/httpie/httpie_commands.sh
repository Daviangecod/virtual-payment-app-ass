#!/bin/bash

# HTTPie commands for testing the virtual payment application's authentication endpoints

# User Registration
http POST http://localhost:3000/v1/API/auth firstname="Assene" lastname="Davida" email="davidaassene@gmail.com" number="1234567890" password="securePassword" address="simbock, yaounde"

# User Login
http POST http://localhost:3000/v1/API/auth/login email="davidaassene@gmail.com" password="securePassword"

# Fetch User Details (requires authentication)
http GET http://localhost:3000/v1/API/users "Authorization: Bearer <your_jwt_token>"