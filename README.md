# 📚 AI-Driven Library Management System – Backend API

A RESTful backend API built with **Node.js**, **Express.js**, and **MongoDB** for managing a university library's book inventory.

---

## 🗂 Folder Structure

```
library-backend/
│
├── config/
│   └── db.js                 # MongoDB connection setup
│
├── controllers/
│   └── bookController.js     # Business logic for all book operations
│
├── models/
│   └── Book.js               # Mongoose schema & model
│
├── routes/
│   └── bookRoutes.js         # Express route definitions
│
├── middleware/
│   └── errorMiddleware.js    # Global error handler & 404 handler
│
├── .env.example              # Environment variable template
├── .gitignore
├── package.json
├── server.js                 # Entry point
└── README.md
```

---

## ⚙️ Tech Stack

| Technology  | Purpose                        |
|-------------|--------------------------------|
| Node.js     | Runtime environment            |
| Express.js  | Web framework                  |
| MongoDB     | NoSQL database                 |
| Mongoose    | ODM for MongoDB                |
| dotenv      | Environment variable management|

---

## 🚀 Getting Started (Local Setup)

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/library-backend.git
cd library-backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
```bash
cp .env.example .env
```
Then edit `.env`:
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/library_db
```

### 4. Run the Server
```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

Server starts at: `http://localhost:5000`

---

## 📋 Book Schema (MongoDB / Mongoose)

| Field           | Type    | Required | Unique | Default       | Notes                             |
|-----------------|---------|----------|--------|---------------|-----------------------------------|
| _id             | ObjectId| Auto     | Yes    | Auto-generated| MongoDB document ID               |
| title           | String  | ✅       | No     | —             | Max 200 chars                     |
| author          | String  | ✅       | No     | —             | Max 100 chars                     |
| isbn            | String  | ✅       | ✅     | —             | Format: 10–17 digits              |
| genre           | String  | ✅       | No     | —             | Enum: Fiction, Science, etc.      |
| publisher       | String  | ✅       | No     | —             | Max 150 chars                     |
| publicationYear | Number  | No       | No     | —             | Range: 1000 – current year        |
| totalCopies     | Number  | ✅       | No     | —             | Min: 1                            |
| availableCopies | Number  | No       | No     | = totalCopies | Min: 0                            |
| shelfLocation   | String  | No       | No     | —             | e.g., "A-12"                      |
| bookType        | String  | No       | No     | Circulating   | Enum: Reference / Circulating     |
| status          | String  | No       | No     | Available     | Enum: Available / Unavailable...  |
| createdAt       | Date    | Auto     | No     | Auto          | Mongoose timestamps               |
| updatedAt       | Date    | Auto     | No     | Auto          | Mongoose timestamps               |

---

## 🔗 REST API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint              | Description                          | Status Codes      |
|--------|-----------------------|--------------------------------------|-------------------|
| POST   | /books                | Add a new book                       | 201, 400          |
| GET    | /books                | Get all books (with filters/paging)  | 200               |
| GET    | /books/:id            | Get a single book by ID              | 200, 404          |
| PUT    | /books/:id            | Update a book                        | 200, 400, 404     |
| DELETE | /books/:id            | Delete a book                        | 200, 404          |
| GET    | /books/search?title=x | Search by title or author            | 200, 400, 404     |

---

## 📬 Postman API Testing Examples

### 1. Add New Book — `POST /books`

**URL:** `http://localhost:5000/books`  
**Method:** POST  
**Headers:** `Content-Type: application/json`

**Request Body:**
```json
{
  "title": "Introduction to Algorithms",
  "author": "Thomas H. Cormen",
  "isbn": "978-0-262-03384-8",
  "genre": "Technology",
  "publisher": "MIT Press",
  "publicationYear": 2022,
  "totalCopies": 5,
  "shelfLocation": "B-04",
  "bookType": "Circulating",
  "status": "Available"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Book added successfully",
  "data": {
    "_id": "665abc123def456789000001",
    "title": "Introduction to Algorithms",
    "author": "Thomas H. Cormen",
    "isbn": "978-0-262-03384-8",
    "genre": "Technology",
    "publisher": "MIT Press",
    "publicationYear": 2022,
    "totalCopies": 5,
    "availableCopies": 5,
    "shelfLocation": "B-04",
    "bookType": "Circulating",
    "status": "Available",
    "createdAt": "2024-06-01T10:00:00.000Z",
    "updatedAt": "2024-06-01T10:00:00.000Z"
  }
}
```

---

### 2. Get All Books — `GET /books`

**URL:** `http://localhost:5000/books`  
**Optional filters:** `?genre=Technology&status=Available&page=1&limit=5`

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Books retrieved successfully",
  "count": 2,
  "total": 2,
  "page": 1,
  "totalPages": 1,
  "data": [ ... ]
}
```

---

### 3. Get Book by ID — `GET /books/:id`

**URL:** `http://localhost:5000/books/665abc123def456789000001`

**Expected Response (200):** Single book object.

**Error (404):**
```json
{
  "success": false,
  "message": "Book not found with ID: 665abc123def456789000001"
}
```

---

### 4. Update Book — `PUT /books/:id`

**URL:** `http://localhost:5000/books/665abc123def456789000001`  
**Headers:** `Content-Type: application/json`

**Request Body (partial update supported):**
```json
{
  "availableCopies": 3,
  "status": "Available",
  "shelfLocation": "B-05"
}
```

---

### 5. Delete Book — `DELETE /books/:id`

**URL:** `http://localhost:5000/books/665abc123def456789000001`

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": {
    "deletedId": "665abc123def456789000001",
    "title": "Introduction to Algorithms"
  }
}
```

---

### 6. Search Books — `GET /books/search`

**Search by title:**  
`http://localhost:5000/books/search?title=algorithms`

**Search by author:**  
`http://localhost:5000/books/search?author=cormen`

**Expected Response (200):**
```json
{
  "success": true,
  "message": "1 book(s) found",
  "count": 1,
  "data": [ ... ]
}
```

---

## 🚦 HTTP Status Codes Used

| Code | Meaning                  |
|------|--------------------------|
| 200  | OK – Success             |
| 201  | Created – Resource added |
| 400  | Bad Request              |
| 404  | Not Found                |
| 500  | Internal Server Error    |

---

## 🐙 GitHub Deployment Steps

```bash
# 1. Initialize git in project root
git init

# 2. Stage all files
git add .

# 3. Commit
git commit -m "Initial commit: Library Management System Backend"

# 4. Create repo on GitHub (github.com > New Repository)
#    Name: library-backend   Visibility: Public

# 5. Link remote and push
git remote add origin https://github.com/YOUR_USERNAME/library-backend.git
git branch -M main
git push -u origin main
```

---

## ☁️ Render Deployment Steps

1. Go to [https://render.com](https://render.com) → Sign Up / Log In
2. Click **New +** → **Web Service**
3. Connect your **GitHub account** → Select the `library-backend` repo
4. Configure:
   - **Name:** `library-backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free
5. Add **Environment Variables** in Render dashboard:
   - `MONGO_URI` → your MongoDB Atlas connection string
   - `NODE_ENV` → `production`
   - `PORT` → `5000`
6. Click **Create Web Service**
7. Render will auto-deploy on every `git push` to `main`

### MongoDB Atlas (for Render / cloud)
1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster → Connect → **Connect your application**
3. Copy the connection string:  
   `mongodb+srv://<user>:<password>@cluster.mongodb.net/library_db`
4. Paste into Render's `MONGO_URI` environment variable

---

## ✅ Validation Rules Summary

- **title** → Required, max 200 characters
- **author** → Required, max 100 characters
- **isbn** → Required, unique, 10–17 digit format
- **genre** → Required, must be from allowed enum list
- **publisher** → Required, max 150 characters
- **totalCopies** → Required, minimum value: 1
- **status** → Default: `Available`

---

## 👨‍💻 Author

University Practical Exam Project — AI-Driven Library Management System
