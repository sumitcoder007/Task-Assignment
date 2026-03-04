🔐 Backend Authentication (Login, Logout & Refresh Token)

This backend authentication system is built using Node.js, Express.js, MongoDB, and JWT. It implements secure user authentication using Access Tokens and Refresh Tokens for session management.

🚀 Features

✅ User Registration with password hashing (bcrypt)

✅ Secure Login using JWT

✅ Access Token (short expiry)

✅ Refresh Token (long expiry)

✅ Protected Routes Middleware

✅ Secure Logout

✅ HTTP-only Cookie Storage

🔑 Authentication Flow

1️⃣ Register – User credentials are stored securely after hashing the password.

2️⃣ Login – Server verifies credentials and generates:

Access Token (short-lived)

Refresh Token (long-lived)

3️⃣ Access Protected Routes – Middleware verifies the access token.

4️⃣ Refresh Token – If access token expires, a new one is generated using the refresh token without logging in again.

5️⃣ Logout – Refresh token is removed and cookies are cleared, ending the session.

📌 Tech Stack

Node.js

Express.js

MongoDB

JWT (jsonwebtoken)

bcrypt

cookie-parser

🎯 Objective

To implement a secure and scalable authentication system with proper token handling, route protection, and session management.
