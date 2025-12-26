MindCraft 🚀

MindCraft is a full-stack MERN SaaS-style platform designed to enable idea sharing, productivity, and content management through role-based access.
It brings together users and administrators in a secure, scalable environment with features like task management, content posting, and product handling.

This project demonstrates real-world full-stack development, including authentication, authorization, API design, and frontend–backend integration.


# Requirements

[Install Node On Your Device](https://nodejs.org/)

# How to Run

```
git clone https://github.com/yashtyagi94/mindcraft.git

# BACKEND
cd server
npm install
npx nodemon index.js

# FRONTEND
cd ../client
npm install
npm run dev
```

# Environment Variables

## Frontend

```
VITE_SERVER_ENDPOINT = https://localhost:3000/api
VITE_TOKEN_KEY = thinkify
VITE_USER_ROLE = role
VITE_COOKIE_EXPIRES = 1
```

## Backend

```
PORT = 3000
DATABASE_URL = ...
DATABASE_NAME = ...
BCRYPT_GEN_SALT_NUMBER = 10
JWT_SECRET_KEY = ...
COOKIE_EXPIRES = 5d
COOKIE_KEY = ...
UPLOAD_DIRECTORY = uploads
```

# Features

## Admin

- Profile
  - Last Month User Activity
  - Role Based User Distribution
- Users Management
- Sign Out

## Student

- Profile
- Add Post
- My Posts
- Add Product
- My Products
- Task Manager
- Setting
  - Change Password
- Sign Out

# Contribution Ideas

- Continue with Google signup/signin
- Single Product Sell Page
- View Task Details
- View User Details(public)
- Edit user, post, product
- Loading View

## Institution/Teacher

- post(text, image)
  - by admin/institution
  - by teacher
- assignments
- poll
- resource sharing
- test

### Design Idea

```
|----------------------------------------------------------------
|                 |                                |  Analytics |
|-----------------|                                |------------|
|                 |          ----------            |  Teachers  |
|-----------------|          | Create |            |  Students  |
|   Institution   |          ----------            |  Courses   |
|-----------------|                                |    Posts   |
|                 |                                |    ....    |
|-----------------|--------------------------------|------------|
```

### Assignments

- title
- description
- subject
- deadline
- total marks
- status
- audience

### Polls

- title
- description
- type(singl, multiple)
- options
- deadline
- status
- anonymous member
- audience

### Resource

- title
- description
- visibility
- url
- audience



🧑‍💻 Author

Yash Tyagi and Kunal Tyagi
Final Year B.Tech (CSE)
Full-Stack Developer | Data Science & AI Enthusiast
