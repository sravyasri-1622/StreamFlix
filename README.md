# 🎬 StreamFlix – Movie Streaming Web Application

StreamFlix is a Netflix-inspired full-stack movie streaming web application developed using React.js, Node.js, Express.js, MongoDB, and Supabase PostgreSQL.

It provides a modern cinematic interface where users can register, log in, manage viewing profiles, explore movies, search titles, maintain personal watchlists, and watch available video content.

The application also includes an admin dashboard for managing the movie catalogue and viewing platform statistics.

---

## 📌 1. Project Overview

StreamFlix is designed to provide a simple and user-friendly online entertainment experience.

The application features a modern dark-themed interface, movie posters, featured movie sections, genre-based browsing, user authentication, profile management, movie details, and video playback.

The project demonstrates full-stack web development through:

- React-based frontend development.
- Node.js and Express.js backend development.
- REST API integration.
- User authentication and authorization.
- Database connectivity.
- Supabase PostgreSQL movie-data integration.
- Cloud deployment.

## 🎯 2. Problem Statement

Users often need a convenient platform to explore movie information, organize their favourite movies, manage viewing profiles, and access available video content.

StreamFlix aims to provide a centralized movie browsing experience with user authentication, profile management, watchlists, and administrative movie catalogue management.

## 🎯 3. Objectives

- Develop a responsive movie streaming web application.
- Provide secure user registration and login.
- Allow users to manage multiple viewing profiles.
- Display movie information and categories.
- Implement movie search and genre filtering.
- Provide personal watchlist functionality.
- Implement video playback for available content.
- Develop an administrative dashboard.
- Integrate backend APIs with database services.
- Demonstrate Supabase PostgreSQL connectivity and movie-data retrieval.

---

## ✨ 4. Project Features

### 👤 User Authentication

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only authentication cookies.
- Logout functionality.
- Protected application routes.

### 👥 Multiple User Profiles

- Create and manage multiple viewing profiles.
- Profile selection interface.
- Support for up to five profiles per account.
- Individual profile watchlists.

### 🎥 Movie Browsing

- Featured movie section.
- Movie posters and backdrop images.
- Movie descriptions and release years.
- Genre-based filtering.
- Movie details page.
- Search movies by title.

### ❤️ My Watchlist

- Add movies to a personal watchlist.
- Remove movies from the watchlist.
- View saved movies in the My List section.

### ▶️ Video Player

- Built-in HTML5 video player.
- Play available video content.
- Track viewing progress.
- Store viewing activity in the database.

### 🛠️ Admin Dashboard

- Admin-only dashboard access.
- View registered users.
- View total movies.
- View watch activity statistics.
- Add new movies.
- Delete movies.
- Manage the movie catalogue.

### 📱 Responsive Design

- Modern dark-themed interface.
- Cinematic movie browsing experience.
- Responsive layouts for desktop and mobile screens.

---

## 🧰 5. Technology Stack

### Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Axios
- Lucide React Icons

### Backend

- Node.js
- Express.js
- REST APIs
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser
- Helmet
- Express Rate Limit

### Databases

- MongoDB
- MongoDB Atlas
- Mongoose
- Supabase PostgreSQL
- Supabase JavaScript Client

### Development and Deployment Tools

- Visual Studio Code
- Git
- GitHub
- npm
- Postman
- Render

---

## 🏗️ 6. System Architecture

StreamFlix follows a client-server architecture.

### Architecture Components

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express processes incoming requests through REST API routes.
4. Authentication middleware verifies authorized requests.
5. MongoDB stores the application's existing user, profile, movie, and activity data.
6. Supabase PostgreSQL provides the movie-data integration used for database connectivity and retrieval.

### Architecture Flow

```text
              USER
                |
                v
       FRONTEND (React + Vite)
                |
                v
          Axios Requests
                |
                v
       BACKEND (Node.js + Express)
                |
                v
       Authentication Middleware
                |
          +-----+------+
          |            |
          v            v
       MongoDB      Supabase
                    PostgreSQL
```

---

## 📂 7. Project Folder Structure

```text
StreamFlix/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── style.css
│   │
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── supabase.js
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   │
│   │   ├── models/
│   │   │   ├── Activity.js
│   │   │   ├── Movie.js
│   │   │   ├── Profile.js
│   │   │   └── User.js
│   │   │
│   │   └── routes/
│   │       ├── admin.js
│   │       ├── auth.js
│   │       ├── movies.js
│   │       ├── profiles.js
│   │       └── user.js
│   │
│   ├── seed.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── README.md
└── .gitignore
```

**Note:** Environment files containing private credentials are excluded from the public repository.

---

## ⚙️ 8. Installation and Setup Instructions

### 8.1 Prerequisites

Install the following:

- Node.js version 18 or later.
- npm.
- MongoDB Atlas account.
- Supabase account.
- Visual Studio Code.
- Git.

### 8.2 Clone the Repository

```bash
git clone https://github.com/srav y asri-1622/StreamFlix.git
```

Navigate into the project folder:

```bash
cd StreamFlix
```

### 8.3 Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

### 8.4 Environment Variables Configuration

Create a `.env` file inside the backend folder.

Configure the following variables with your own credentials:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret

CLIENT_URL=http://localhost:5173

ADMIN_NAME=StreamFlix Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_strong_admin_password

SUPABASE_URL=your_supabase_project_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

**Security Notes:**

- Replace all placeholder values with your actual configuration.
- Never upload `.env` files to GitHub.
- Never expose database passwords or JWT secrets.
- Never expose Supabase secret or service-role keys in frontend code or public repositories.

### 8.5 MongoDB Configuration

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Configure database network access.
4. Create a database user.
5. Copy the MongoDB connection string.
6. Add it to the `MONGODB_URI` variable.

### 8.6 Supabase Configuration

1. Create a Supabase account.
2. Create a new Supabase project.
3. Open the SQL Editor or Table Editor.
4. Create the `movies` table.
5. Configure the project URL and publishable key in the backend environment variables.
6. Connect Supabase using the Supabase JavaScript client.

The current `movies` table contains the following columns:

| Column | Data Type |
|---|---|
| id | text |
| title | text |
| description | text |
| poster_url | text |
| backdrop_url | text |
| genre | text |
| release_year | integer |
| rating | numeric |
| created_at | timestamptz |

The backend connects to Supabase and retrieves movie records through its movie-data integration.

**Current Database Implementation:** MongoDB is used for the main application data. Supabase PostgreSQL is integrated for movie-data connectivity and retrieval. The Supabase integration is not yet the primary database for all application features.

### 8.7 Seed Sample Data

Run the following command inside the backend folder:

```bash
npm run seed
```

This command inserts sample movie data into MongoDB and creates an initial administrator account if supported by the project's seed implementation.

### 8.8 Start the Backend Server

```bash
npm run dev
```

Backend local URL:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 8.9 Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

---

## 🔗 9. API Endpoints and Documentation

The backend provides REST API endpoints for authentication, movie browsing, profiles, user features, and administration.

### 9.1 Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/logout` | Log out the current user |
| GET | `/api/auth/me` | Get current authenticated user |

### 9.2 Movie APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/movies/` | Retrieve movie catalogue |
| GET | `/api/movies?genre=Action` | Filter movies by genre |
| GET | `/api/movies?search=Movie` | Search movies |
| GET | `/api/movies/:id` | Retrieve movie details |

### 9.3 Profile APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Retrieve user profiles |
| POST | `/api/profiles` | Create a profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

### 9.4 User APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/watchlist` | Retrieve watchlist |
| POST | `/api/user/watchlist/:movieId` | Add movie to watchlist |
| DELETE | `/api/user/watchlist/:movieId` | Remove movie from watchlist |
| GET | `/api/user/history` | Retrieve viewing activity |
| POST | `/api/user/history/:movieId` | Save viewing progress |

### 9.5 Admin APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/stats` | Retrieve dashboard statistics |
| POST | `/api/admin/movies` | Add a movie |
| PUT | `/api/admin/movies/:id` | Update a movie |
| DELETE | `/api/admin/movies/:id` | Delete a movie |

### 9.6 Supabase Integration

The movie API is connected to Supabase PostgreSQL for retrieving movie records.

The deployed movie endpoint is:

```text
https://streamflix-11.onrender.com/api/movies/
```

Use Postman to test the API and inspect the returned JSON response.

**Note:** Endpoint availability and HTTP methods should be verified against the current backend source code before testing or extending the API.

---

## 🗄️ 10. Database Schema and Integration

### 10.1 MongoDB Models

| Model | Purpose |
|---|---|
| User | Stores user account information and roles |
| Profile | Stores viewing profiles and watchlists |
| Movie | Stores movie information and video URLs |
| Activity | Stores viewing progress and activity |

### 10.2 Supabase PostgreSQL

Supabase PostgreSQL is integrated into the backend through the Supabase JavaScript client.

The `movies` table contains movie information such as:

- Movie ID.
- Title.
- Description.
- Poster URL.
- Backdrop URL.
- Genre.
- Release year.
- Rating.
- Creation timestamp.

The integration demonstrates:

- Supabase project connectivity.
- Movie record insertion.
- Movie record retrieval.
- Backend communication with the online PostgreSQL database.

**Database Architecture Status:** The existing application uses MongoDB for its main application features, while Supabase PostgreSQL is used for the movie-data integration. Full migration of all application data to Supabase is a future enhancement.

---

## 🔐 11. Authentication and Authorization

StreamFlix implements authentication using:

- bcryptjs for password hashing.
- JSON Web Tokens for authentication.
- HTTP-only cookies for token storage.
- Express middleware for protected routes.
- Role-based authorization for administrative functionality.

### Authentication Workflow

1. A user registers using the registration form.
2. The backend validates the submitted information.
3. Passwords are hashed before storage.
4. The user logs in with registered credentials.
5. The backend verifies the credentials.
6. A JWT is generated after successful authentication.
7. The authentication cookie is used for subsequent protected requests.
8. The user can log out through the logout endpoint.

---

## 🧪 12. Testing and Validation

The application can be tested using:

- Browser testing for frontend functionality.
- Postman for REST API testing.
- MongoDB Atlas for database verification.
- Supabase Table Editor for PostgreSQL verification.

Important test cases:

1. User registration.
2. User login and logout.
3. Protected route access.
4. Movie listing and search.
5. Profile creation.
6. Watchlist operations.
7. Admin dashboard access.
8. Supabase database connectivity.
9. Supabase movie-data retrieval.

### API Testing Screenshots

Add your actual Postman screenshots below after capturing them.

```text
1. GET Movies API response
2. POST User Registration response
3. POST User Login response
4. GET Authenticated User response
```

---

## 🖥️ 13. Application Screenshots

Add actual screenshots of your deployed application in this section.

Suggested screenshots:

1. Login and Registration Page.
2. StreamFlix Home Page.
3. Movie Details Page.
4. Movie Player Page.
5. Profile Selection Page.
6. Admin Dashboard.

Example image references:

```markdown
![Login Page](screenshots/login.png)

![Home Page](screenshots/home.png)

![Movie Details](screenshots/movie-details.png)

![Movie Player](screenshots/player.png)

![Admin Dashboard](screenshots/admin.png)
```

Create a `screenshots` folder in the repository and add the corresponding image files before using these references.

---

## 🚀 14. Deployment Details

StreamFlix is deployed using Render.

### Frontend Deployment

**Platform:** Render

**Live Application:**

https://streamflix-4-ogyq.onrender.com/

### Backend Deployment

**Platform:** Render

**Backend API:**

https://streamflix-11.onrender.com

### GitHub Repository

https://github.com/sravyasri-1622/StreamFlix

### GitHub Profile

https://github.com/sravyasri-1622

### Deployment Architecture

```text
          USER
            |
            v
     Render Frontend
      (React + Vite)
            |
            v
      Render Backend
     (Node + Express)
            |
       +----+----+
       |         |
       v         v
    MongoDB   Supabase
              PostgreSQL
```

---

## 🔮 15. Future Enhancements

- Complete migration of application data to Supabase PostgreSQL.
- Improved database integration across all application features.
- Movie recommendations based on viewing activity.
- Advanced movie filtering.
- Movie ratings and reviews.
- Improved video streaming support.
- Continue Watching interface.
- Email verification and password recovery.
- Enhanced admin movie editing.
- Cloud-based video hosting.
- Automated testing.

---

## 📚 16. References and Documentation

- React.js: https://react.dev/
- Vite: https://vite.dev/
- Node.js: https://nodejs.org/
- Express.js: https://expressjs.com/
- MongoDB: https://www.mongodb.com/docs/
- Mongoose: https://mongoosejs.com/docs/
- Supabase: https://supabase.com/docs
- Supabase JavaScript Client: https://supabase.com/docs/reference/javascript/introduction
- Axios: https://axios-http.com/docs/intro
- JSON Web Tokens: https://jwt.io/introduction
- Render: https://render.com/docs

---

## ⚠️ 17. Project Disclaimer

StreamFlix is an educational full-stack web development project inspired by popular movie streaming platforms.

It is not affiliated with or endorsed by Netflix.

The movie catalogue uses sample data and demonstration video URLs. Replace these with content that you own or have permission to stream before public deployment.

---

## 👩‍💻 18. Author

**G. Sravya Sri**

GitHub Profile: https://github.com/sravyasri-1622

Project Repository: https://github.com/sravyasri-1622/StreamFlix

Frontend: https://streamflix-4-ogyq.onrender.com/

Backend: https://streamflix-11.onrender.com

---

⭐ If you find this project interesting, feel free to explore the repository!

**Built with React.js, Node.js, Express.js, MongoDB, and Supabase PostgreSQL.**
