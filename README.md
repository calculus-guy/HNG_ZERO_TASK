# Profile Endpoint

This project implements a simple GET endpoint `/me` that returns user information along with a random cat fact fetched from the Cat Facts API.

## Requirements
- Node.js
- Express
- Axios
- Dotenv

## Setup

1. Clone the repository.
   git clone https://github.com/calculus-guy/HNG_ZERO_TASK.git
   cd profile-endpoint


Install dependencies.

npm install


Create a .env file in the root directory and add the following configuration:

USER_EMAIL=sakariyauabdullateef993@gmail.com
USER_NAME=Sakariyau Abdullateef
USER_STACK=Node.js/Express


Run the server.

node server.js


Test the /me endpoint by visiting http://localhost:8080/me



API Documentation

GET /me

Returns a JSON response with user data and a random cat fact.

Response Format
{
  "status": "success",
  "user": {
    "email": "sakariyauabdullateef993@gmail.com",
    "name": "Sakariyau Abdullateef",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-15T12:34:56.789Z",
  "fact": "Cats sleep 70% of their lives."
}

Error Handling

In case of an error, the server will return a 500 status code and the following response:

{
  "status": "error",
  "message": "An error occurred while processing your request."
}

Environment Variables

USER_EMAIL: Your personal email address.

USER_NAME: Your full name.

USER_STACK: Your backend technology stack (e.g., "Node.js/Express").