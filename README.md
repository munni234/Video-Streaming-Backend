# Video Streaming Platform – Backend API

A RESTful backend API for a YouTube-like video streaming platform, built with Node.js, Express.js, MongoDB and Mongoose. The application provides APIs for user authentication, video management, subscriptions, playlists, comments and likes.

## 🚀 Features

### 1. Authentication & User Management
- User registration and login.
- JWT-based authentication.
- Access token and refresh token management.
- Secure password hashing.
- User profile management.
- Protected routes using authentication middleware.

### 2. Video Management
- Upload videos using Multer.
- Store video files and media on Cloudinary.
- Create, update and delete videos.
- Get video details by ID.
- Retrieve published videos.
- Search and filter videos.
- Track video views.
- Toggle video publishing status.

### 3. Playlist Management
- Create and delete playlists.
- Update playlist details.
- Retrieve playlists by user ID.
- Retrieve individual playlists by playlist ID.
- Add and remove videos from playlists.

### 4. Subscription Management
- Subscribe to a channel.
- Unsubscribe from a channel.
- Retrieve channel subscribers.
- Retrieve subscribed channels.
- Check subscription status.

### 5. Comments Management
- Add comments to videos.
- Update existing comments.
- Delete comments.
- Retrieve video comments.

### 6. Likes Management
- Like and unlike videos.
- Manage user likes.
- Retrieve liked videos.

### 7. API Documentation
- REST API documentation using Swagger/OpenAPI.
- API endpoint testing using Postman.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Multer | File upload handling |
| Cloudinary | Video and image storage |
| Swagger | API documentation |
| Postman | API testing |
| dotenv | Environment configuration |

## 📁 Project Structure

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB or MongoDB Atlas account
- Cloudinary account

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/video-streaming-backend.git
```

### 2. Navigate to the project directory

```bash
cd video-streaming-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=8000

MONGODB_URI=your_mongodb_connection_string

CORS_ORIGIN=*

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Use the variable names expected by your actual application. Never commit real credentials or secrets to GitHub.

### 5. Start the development server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:8000
```

## 📡 API Documentation

The API follows RESTful architecture and uses HTTP methods to perform operations.

| HTTP Method | Purpose |
|---|---|
| GET | Retrieve resources |
| POST | Create resources |
| PATCH | Partially update resources |
| PUT | Replace resources |
| DELETE | Remove resources |

### Main API Modules

| Module | Operations |
|---|---|
| Users | Register, login, logout, profile |
| Videos | Upload, update, delete, search, retrieve |
| Playlists | Create, update, delete, retrieve |
| Subscriptions | Subscribe, unsubscribe, retrieve |
| Comments | Create, update, delete, retrieve |
| Likes | Like, unlike, retrieve |

### Swagger Documentation

Swagger/OpenAPI is used to document and explore API endpoints.

Swagger URL (if configured):

```text
http://localhost:8000/api-docs
```

## 🔐 Authentication

The application uses JSON Web Tokens (JWT) for authentication.

Authentication flow:

1. User registers or logs in.
2. Server generates access and refresh tokens.
3. Access token is used to authenticate protected requests.
4. Refresh token is used to generate a new access token.
5. Authentication middleware verifies the token and attaches the authenticated user to `req.user`.

Protected routes require valid authentication.

## 🗄️ Database Models

The application uses MongoDB with Mongoose schemas.

Main database models:

- **User:** Stores user information and authentication details.
- **Video:** Stores video metadata, ownership and publishing status.
- **Playlist:** Stores playlist information, owner and referenced videos.
- **Subscription:** Maintains subscriber and channel relationships.
- **Comment:** Stores video comments and their authors.
- **Like:** Manages user likes on supported resources.

## 🧪 API Testing

API endpoints can be tested using Postman.

Testing includes:

- Authentication and authorization.
- Request body validation.
- Query parameters and URL parameters.
- File uploads.
- CRUD operations.
- Error responses.
- Database relationships.

## 🧠 Backend Concepts Implemented

This project demonstrates practical implementation of:

- RESTful API architecture.
- MVC-style project organization.
- JWT authentication and authorization.
- MongoDB relationships and references.
- Mongoose population.
- MongoDB aggregation pipelines.
- Async/await and centralized error handling.
- Reusable API response and error utilities.
- File upload and cloud storage integration.
- API documentation.

## 👨‍💻 Author

**Faiza mushtaq**

Backend Developer | Node.js | Express.js | MongoDB

GitHub: [Your GitHub Profile](https://github.com/YOUR_USERNAME)

## 📄 License

This project is available for educational and portfolio purposes.
