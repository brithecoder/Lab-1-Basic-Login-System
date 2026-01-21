# 🛡️ Mongoose Auth API
A secure Node.js authentication system using Express, MongoDB, and JSON Web Tokens (JWT).

## 🚀 Features
**User Registration:** Hashes passwords using bcrypt.

**Secure Login:** Validates credentials and returns a JWT.

**Database:** Uses Mongoose schemas with built-in validation.

**Environment Safety:** Protects sensitive keys using .env.

## 🛠️ Setup Instructions
**Install Dependencies:**

```Bash

npm install express axios dotenv bcrypt mongoose jsonwebtoken 

```
**Environment Variables:** Create a .env file in the root directory and add:

```Plaintext
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_key
```
**Run the Server:**

``` Bash

node server.js
``` 

## 📡 API Endpoints
**1. Register a User**
**URL:** /api/Users/register

**Method:** POST

**Body:**

```JSON

{
  "username": "exampleUser",
  "email": "user@test.com",
  "password": "password123"
}
```
![ScreenShot of register](../registerSS.png)
**2. Login**
**URL:** /api/Users/login

**Method:** POST

**Body:**

```JSON

{
  "email": "user@test.com",
  "password": "password123"
}
```
***Success Response:** Returns a token and user object.
![ScreenShot of register](../loginSS.png)

## 🧪 Testing with Postman
Set request type to POST.

Ensure the Body is set to raw and the type is JSON.

Check that the URL matches your server port (e.g., http://localhost:3000/api/Users/login).