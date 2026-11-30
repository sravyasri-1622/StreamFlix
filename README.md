# 🎬 StreamFlix – Movie Streaming Web Application

StreamFlix is a Netflix-inspired full-stack movie streaming web application developed using React, Node.js, Express.js, and MongoDB. It provides a modern cinematic interface where users can create accounts, manage multiple profiles, explore movies, search titles, maintain personal watchlists, and watch available video content.

The application also includes an admin dashboard for managing the movie catalogue and monitoring platform statistics.

---

## 📌 Project Overview

StreamFlix is designed to provide a simple and user-friendly online entertainment experience. It features a modern dark-themed interface, movie posters, featured movie sections, genre-based browsing, user authentication, and profile management.

The project demonstrates full-stack web development by integrating a React frontend with a REST API backend and MongoDB database.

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
- Add movies to your personal watchlist.
- Remove movies from your watchlist.
- View saved movies in the My List section.

### ▶️ Video Player
- Built-in HTML5 video player.
- Play available video content.
- Track viewing progress.
- Store viewing activity in MongoDB.

### 🛠️ Admin Dashboard
- Admin-only dashboard access.
- View total registered users.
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

## 🧰 Technologies Used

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

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm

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

Follow these steps to run the StreamFlix project locally.

### 1. Prerequisites

Install the following before starting:

- Node.js (version 18 or later)
- npm
- MongoDB Atlas account or local MongoDB installation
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

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Install the required dependencies:

```bash
npm install
```

### 4. Environment Configuration

Create a `.env` file inside the backend folder.

Add the following configuration:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret

CLIENT_URL=http://localhost:5173

ADMIN_NAME=StreamFlix Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_strong_admin_password
```

**Important:** Replace the placeholder values with your own configuration. Never upload `.env` files or real credentials to GitHub.

### 5. Database Configuration

1. Create a MongoDB Atlas account.
2. Create a new database cluster.
3. Configure database network access.
4. Create a database user.
5. Copy the MongoDB connection string.
6. Add the connection string to `MONGODB_URI` in your backend `.env` file.

### 6. Seed Sample Movie Data

Run the following command inside the backend folder:

```bash
npm run seed
```

This command inserts sample movie data into MongoDB and creates an initial administrator account if one does not already exist.

The seeded administrator credentials are configured through the backend environment variables.

### 7. Start the Backend Server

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

### 8. Frontend Setup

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

The backend provides the following REST API endpoints.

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

---

## 🗄️ Database Models

StreamFlix uses MongoDB with Mongoose models.

| Model | Purpose |
|---|---|
| User | Stores user account information and roles |
| Profile | Stores viewing profiles and watchlists |
| Movie | Stores movie information and video URLs |
| Activity | Stores viewing progress and activity |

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

---

## 🚀 Future Enhancements

- Movie recommendations based on viewing activity.
- Advanced movie filtering.
- Movie ratings and reviews.
- Improved video streaming support.
- Continue watching interface.
- Email verification and password recovery.
- Enhanced admin movie editing.
- Cloud-based video hosting.
- Automated testing.

---

## ⚠️ Project Disclaimer

StreamFlix is an educational full-stack web development project inspired by popular movie streaming platforms.

It is not affiliated with or endorsed by Netflix.

The seeded movie catalogue uses sample data and demonstration video URLs. Replace these with content that you own or have permission to stream before public deployment.

---

## 👩‍💻 Author

**G. Sravya Sri**

GitHub: [@sravyasri-1622](https://github.com/sravyasri-1622)

Project Repository: [StreamFlix](https://github.com/sravyasri-1622/StreamFlix)

---

⭐ If you find this project interesting, feel free to explore the repository!

**Built with passion using React, Node.js, Express.js and MongoDB.**
