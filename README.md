# 🎬 StreamFlix – Movie Streaming Web Application

StreamFlix is a Netflix-inspired full-stack movie streaming web application developed using React.js, Node.js, Express.js, MongoDB, and Supabase.

It provides a modern cinematic interface where users can create accounts, manage multiple profiles, explore movies, search titles, maintain personal watchlists, and watch available video content.

The application also includes an admin dashboard for managing the movie catalogue and monitoring platform statistics.

---

## 📌 Project Overview

StreamFlix is designed to provide a simple and user-friendly online entertainment experience.

It features a modern dark-themed interface, movie posters, featured movie sections, genre-based browsing, user authentication, profile management, and movie details.

The project demonstrates full-stack web development through a React frontend, Express REST API backend, database integration, and authentication mechanisms.

## ✨ Features

### 👤 User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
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

## 🧰 Technology Stack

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
- REST API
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

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm
- Postman

---

## 🏗️ System Architecture

StreamFlix follows a client-server architecture.

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express processes requests through REST API routes.
4. JWT authentication protects authorized resources.
5. MongoDB stores the application's existing user, movie, profile, and activity data.
6. Supabase PostgreSQL is integrated for movie-data connection and retrieval testing.

**Architecture Flow:**

Frontend (React + Vite)  
↓  
Axios API Requests  
↓  
Backend (Node.js + Express.js)  
↓  
Authentication and Authorization  
↓  
MongoDB / Supabase PostgreSQL

---

## 📂 Project Structure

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
│   ├── .env
│   ├── seed.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Prerequisites

Install the following before starting:

- Node.js (version 18 or later)
- npm
- MongoDB Atlas account or local MongoDB installation
- Supabase account
- Visual Studio Code
- Git

### 2. Clone the Repository

```bash
git clone https://github.com/sravyasri-1622/StreamFlix.git
```

Navigate into the project folder:

```bash
cd StreamFlix
```

### 3. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install the required dependencies:

```bash
npm install
```

### 4. Environment Configuration

Create a `.env` file inside the backend folder.

Add the following configuration with your own credentials:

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

**Important:**
- Replace the placeholder values with your actual configuration.
- Never upload `.env` files or database credentials to GitHub.
- Never expose Supabase secret or service-role keys in frontend code or a public repository.

### 5. MongoDB Configuration

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Configure database network access.
4. Create a database user.
5. Copy the MongoDB connection string.
6. Add the connection string to `MONGODB_URI` in your backend `.env` file.

### 6. Supabase Configuration

1. Create a Supabase account.
2. Create a new Supabase project.
3. Open the SQL Editor or Table Editor.
4. Create the `movies` table.
5. Configure the project URL and publishable key in the backend `.env` file.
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

Supabase connection and movie-data retrieval are verified through backend API endpoints.

**Current database implementation:** The main application features continue to use MongoDB. Supabase is currently used for a separate movie-data integration and retrieval test.

### 7. Seed Sample Movie Data

Run the following command inside the backend folder:

```bash
npm run seed
```

This command inserts sample movie data into MongoDB and creates an initial administrator account if one does not already exist.

### 8. Start the Backend Server

```bash
npm run dev
```

Backend API:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 9. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

---

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Get current user |

### Movies

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/movies` | Get all movies |
| GET | `/api/movies?genre=Action` | Filter by genre |
| GET | `/api/movies?search=Movie` | Search movies |
| GET | `/api/movies/:id` | Get movie details |

### Profiles

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Get user profiles |
| POST | `/api/profiles` | Create a profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

### User Features

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/watchlist` | Get watchlist |
| POST | `/api/user/watchlist/:movieId` | Add movie |
| DELETE | `/api/user/watchlist/:movieId` | Remove movie |
| GET | `/api/user/history` | Get viewing activity |
| POST | `/api/user/history/:movieId` | Save viewing progress |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/stats` | Get dashboard statistics |
| POST | `/api/admin/movies` | Add a movie |
| PUT | `/api/admin/movies/:id` | Update a movie |
| DELETE | `/api/admin/movies/:id` | Delete a movie |

### Supabase Integration

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/supabase-test` | Test Supabase connection |
| GET | `/api/supabase-movies` | Retrieve movie data from Supabase |

---

## 🗄️ Database Models

### MongoDB Models

| Model | Purpose |
|---|---|
| User | Stores user account information and roles |
| Profile | Stores viewing profiles and watchlists |
| Movie | Stores movie information and video URLs |
| Activity | Stores viewing progress and activity |

### Supabase PostgreSQL

The Supabase `movies` table stores sample movie information used to verify the PostgreSQL integration.

The current Supabase integration demonstrates:
- Supabase project connectivity.
- Movie record insertion.
- Movie record retrieval through the backend API.

---

## 🔐 Security Features

- Password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only authentication cookies.
- Protected user routes.
- Admin role-based authorization.
- Helmet security middleware.
- Rate limiting on authentication routes.
- Environment-based configuration.
- Private database credentials stored in environment variables.

---

## 🧪 Testing

The project can be tested using:

- Browser testing for frontend functionality.
- Postman for REST API testing.
- MongoDB Atlas for database verification.
- Supabase Table Editor for PostgreSQL record verification.

Important test cases include:

1. User registration.
2. User login and logout.
3. Protected route access.
4. Movie listing and search.
5. Profile creation.
6. Watchlist operations.
7. Admin dashboard access.
8. Supabase connection.
9. Supabase movie-data retrieval.

---

## 🚀 Future Enhancements

- Complete migration of application data to Supabase PostgreSQL.
- Improved database integration across application features.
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

## ⚠️ Project Disclaimer

StreamFlix is an educational full-stack web development project inspired by popular movie streaming platforms.

It is not affiliated with or endorsed by Netflix.

The movie catalogue uses sample data and demonstration video URLs. Replace these with content that you own or have permission to stream before public deployment.

---

## 👩‍💻 Author

**G. Sravya Sri**

GitHub: [@sravyasri-1622](https://github.com/sravyasri-1622)

Project Repository: [StreamFlix](https://github.com/sravyasri-1622/StreamFlix)

---

⭐ If you find this project interesting, feel free to explore the repository!

**Built with React.js, Node.js, Express.js, MongoDB, and Supabase.**
