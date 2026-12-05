
import React, {
  useEffect,
  useState,
  createContext,
  useContext
} from "react";

import {
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

import {
  Play,
  Plus,
  Check,
  Search,
  LogOut,
  LayoutDashboard,
  Trash2,
  ArrowLeft
} from "lucide-react";

import api from "./api";

const C = createContext(null);
const useApp = () => useContext(C);

// AUTH PROVIDER
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [profiles, setProfiles] = useState([]);

  async function refresh() {
    try {
      const r = await api.get("/auth/me");
      setUser(r.data.user);

      const p = await api.get("/profiles");
      setProfiles(p.data);

      if (!profile && p.data[0]) {
        setProfile(p.data[0]);
      }
    } catch {
      setUser(null);
      setProfile(null);
      setProfiles([]);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  return (
    <C.Provider value={{
      user,
      setUser,
      profile,
      setProfile,
      profiles,
      setProfiles,
      refresh
    }}>
      {children}
    </C.Provider>
  );
}

// PROTECTED ROUTES
function Protected({ children, admin = false }) {
  const { user } = useApp();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (admin && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

// HEADER
function Header() {
  const {
    user,
    profile,
    setProfile,
    profiles,
    refresh
  } = useApp();

  const [query, setQuery] = useState("");
  const nav = useNavigate();

  return (
    <header className="nav">

      <Link to="/" className="logo">
        <span>S</span> STREAMFLIX
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/my-list">My List</Link>
        {user?.role === "admin" &&
          <Link to="/admin">Admin</Link>
        }
      </nav>

      <div className="navright">

        <form
          className="search"
          onSubmit={e => {
            e.preventDefault();
            nav("/?search=" + encodeURIComponent(query));
          }}
        >
          <Search size={16} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search titles"
          />
        </form>

        {user ? (
          <>
            <button
              className="profile-chip"
              onClick={() => nav("/profiles")}
            >
              <img
                src={
                  profile?.avatar ||
                  "https://api.dicebear.com/8.x/bottts-neutral/svg?seed=streamflix"
                }
              />
              {profile?.name || user.name}
            </button>

            <button
              className="iconbutton"
              title="Sign out"
              onClick={async () => {
                await api.post("/auth/logout");
                setProfile(null);
                await refresh();
                nav("/login");
              }}
            >
              <LogOut size={17} />
            </button>
          </>
        ) : (
          <Link className="button red small" to="/login">
            Sign in
          </Link>
        )}

      </div>
    </header>
  );
}

// MOVIE CARD
function MovieCard({ movie }) {
  const { profile, user } = useApp();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user && profile) {
      api.get("/user/watchlist", {
        headers: { "x-profile-id": profile._id }
      })
        .then(r =>
          setSaved(
            r.data.some(x => x._id === movie._id)
          )
        )
        .catch(() => {});
    }
  }, [user, profile, movie._id]);

  async function toggle(e) {
    e.preventDefault();

    if (!user) {
      location.href = "/login";
      return;
    }

    try {
      const config = {
        headers: { "x-profile-id": profile._id }
      };

      if (saved) {
        await api.delete(
          "/user/watchlist/" + movie._id,
          config
        );
      } else {
        await api.post(
          "/user/watchlist/" + movie._id,
          {},
          config
        );
      }

      setSaved(!saved);
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <article className="movie">

      <Link to={"/movie/" + movie._id}>
        <img
          className="poster"
          src={movie.poster}
          alt={movie.title}
          onError={e => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              "https://placehold.co/300x450/15151f/ffffff?text=Poster+Unavailable";
          }}
        />
      </Link>

      <div className="movie-info">

        <div>
          <b>{movie.title}</b>
          <small>
            {movie.year} · {(movie.genre || []).slice(0, 2).join(" / ")}
          </small>
        </div>

        <button
          className="round"
          onClick={toggle}
          title="Add to My List"
        >
          {saved ? <Check size={16} /> : <Plus size={16} />}
        </button>

      </div>
    </article>
  );
}

// HOME PAGE
function Home() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const [search, setSearch] = useState(
    new URLSearchParams(location.search).get("search") || ""
  );

  useEffect(() => {
    api.get("/movies", {
      params: search ? { search } : {}
    })
      .then(r => {
        setMovies(r.data);
        setError("");
      })
      .catch(e => setError(e.message));
  }, [search]);

  const featured =
    movies.find(m => m.featured) || movies[0];

  const genres = [
    ...new Set(movies.flatMap(m => m.genre || []))
  ];

  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: featured?.backdrop
            ? `linear-gradient(90deg,#09090d 0%,rgba(9,9,13,.88) 35%,rgba(9,9,13,.12) 100%),linear-gradient(0deg,#09090d,transparent 55%),url(${featured.backdrop})`
            : undefined
        }}
      >

        <div className="hero-copy">

          <p className="eyebrow">
            <span /> STREAMFLIX ORIGINAL
          </p>

          <p className="kicker">
            YOUR NEXT GREAT STORY
          </p>

          <h1>
            {featured?.title || "Stories worth staying in for"}
            <i>.</i>
          </h1>

          <p className="hero-desc">
            {featured?.description || "Discover a world of entertainment."}
          </p>

          <div className="meta">
            {featured?.year}
            <span>{featured?.rating}</span>
            <span>HD</span>
          </div>

          <div className="actions">

            {featured && (
              <Link
                className="button red"
                to={"/movie/" + featured._id}
              >
                <Play size={17} fill="currentColor" />
                Explore title
              </Link>
            )}

            <Link className="button glass" to="/my-list">
              <Plus size={17} />
              My List
            </Link>

          </div>
        </div>
      </section>

      <main className="page">

        {error && <p className="error">{error}</p>}

        {search && (
          <div className="section-heading">
            <div>
              <small>SEARCH RESULTS</small>
              <h2>{search}</h2>
            </div>

            <button
              className="textbutton"
              onClick={() => {
                setSearch("");
                history.replaceState(null, "", "/");
              }}
            >
              Clear search
            </button>
          </div>
        )}

        {!search && (
          <div className="section-heading">
            <div>
              <small>HANDPICKED FOR YOU</small>
              <h2>Explore titles<i>.</i></h2>
            </div>

            <span className="muted">
              {movies.length} titles
            </span>
          </div>
        )}

        <div className="filters">
          <button onClick={() => {
            setSearch("");
            api.get("/movies").then(r => setMovies(r.data));
          }}>
            All titles
          </button>

          {genres.map(g => (
            <button
              key={g}
              onClick={() => {
                api.get("/movies", {
                  params: { genre: g }
                }).then(r => setMovies(r.data));
              }}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="grid">
          {movies.map(m => (
            <MovieCard key={m._id} movie={m} />
          ))}
        </div>

        {!movies.length && !error && (
          <p className="muted">
            No titles available.
          </p>
        )}

      </main>
    </>
  );
}

// LOGIN / REGISTER
function AuthPage({ register = false }) {
  const { setUser, refresh } = useApp();
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();

    try {
      const r = await api.post(
        "/auth/" + (register ? "register" : "login"),
        form
      );

      setUser(r.data.user);
      await refresh();
      nav("/profiles");

    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="authscreen">

      <form className="authbox" onSubmit={submit}>

        <Link className="logo" to="/">
          <span>S</span> STREAMFLIX
        </Link>

        <h1>
          {register ? "Create your account" : "Welcome back"}
          <i>.</i>
        </h1>

        <p className="muted">
          Your next favourite story is waiting.
        </p>

        {register && (
          <input
            placeholder="Full name"
            required
            value={form.name}
            onChange={e =>
              setForm({ ...form, name: e.target.value })
            }
          />
        )}

        <input
          type="email"
          placeholder="Email address"
          required
          value={form.email}
          onChange={e =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password (minimum 8 characters)"
          minLength="8"
          required
          value={form.password}
          onChange={e =>
            setForm({ ...form, password: e.target.value })
          }
        />

        {error && <p className="error">{error}</p>}

        <button className="button red full">
          {register ? "Create account" : "Sign in"}
        </button>

        <p className="muted">
          {register
            ? "Already have an account?"
            : "New to StreamFlix?"}

          {" "}

          <Link
            className="inline-link"
            to={register ? "/login" : "/register"}
          >
            {register ? "Sign in" : "Create an account"}
          </Link>
        </p>

      </form>
    </div>
  );
}

// PROFILES
function Profiles() {
  const { profiles, setProfile, refresh } = useApp();
  const nav = useNavigate();
  const [name, setName] = useState("");

  async function add() {
    try {
      await api.post("/profiles", { name });
      setName("");
      await refresh();
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <div className="profiles">

      <p className="eyebrow">STREAMFLIX</p>
      <h1>Who's watching?</h1>

      <div className="profile-grid">
        {profiles.map(p => (
          <button
            className="profile-card"
            key={p._id}
            onClick={() => {
              setProfile(p);
              nav("/");
            }}
          >
            <img src={p.avatar} />
            <b>{p.name}</b>
          </button>
        ))}
      </div>

      <div className="add-profile">
        <input
          placeholder="New profile name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <button className="button red" onClick={add}>
          Add profile
        </button>
      </div>

      <button className="textbutton" onClick={() => nav("/")}>
        Continue
      </button>

    </div>
  );
}

// MOVIE DETAILS
function MovieDetails() {
  const { id } = useParams();
  const [m, setM] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setM(null);
    api.get("/movies/" + id)
      .then(r => setM(r.data))
      .catch(e => setError(e.message));
  }, [id]);

  if (!m) {
    return (
      <div className="page">
        {error || "Loading title..."}
      </div>
    );
  }

  return (
    <div className="detailpage">

      <div
        className="detailback"
        style={{
          backgroundImage: m.backdrop
            ? `linear-gradient(0deg,#09090d,transparent),url(${m.backdrop})`
            : "linear-gradient(0deg,#09090d,#222)"
        }}
      />

      <div className="detailcopy">

        <Link to="/" className="textbutton">
          <ArrowLeft size={16} /> Back
        </Link>

        <small>{m.genre?.join(" · ")}</small>

        <h1>{m.title}<i>.</i></h1>

        <p>{m.description}</p>

        <div className="meta">
          {m.year}
          <span>{m.rating}</span>
          <span>{m.language}</span>
        </div>

        <div className="actions">

          <Link
            className="button red"
            to={"/watch/" + m._id}
          >
            <Play size={17} fill="currentColor" />
            Play
          </Link>

          <WatchButton movie={m} />

        </div>
      </div>
    </div>
  );
}

// WATCHLIST BUTTON
function WatchButton({ movie }) {
  const { profile } = useApp();
  const [saved, setSaved] = useState(false);

  async function toggle() {
    if (!profile) return;

    try {
      const c = {
        headers: { "x-profile-id": profile._id }
      };

      if (saved) {
        await api.delete(
          "/user/watchlist/" + movie._id,
          c
        );
      } else {
        await api.post(
          "/user/watchlist/" + movie._id,
          {},
          c
        );
      }

      setSaved(!saved);

    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <button className="button glass" onClick={toggle}>
      {saved ? <Check size={17} /> : <Plus size={17} />}
      My List
    </button>
  );
}

// VIDEO PLAYER
function Player() {
  const { id } = useParams();
  const { profile } = useApp();

  const [m, setM] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setM(null);

    api.get("/movies/" + id)
      .then(r => setM(r.data))
      .catch(e => setError(e.message));
  }, [id]);

  function save(e) {
    if (!m || !profile) return;

    const d = e.currentTarget.duration;
    const p = e.currentTarget.currentTime;

    api.post(
      "/user/history/" + m._id,
      {
        progress: d ? Math.round(p / d * 100) : 0
      },
      {
        headers: { "x-profile-id": profile._id }
      }
    ).catch(() => {});
  }

  if (!m) {
    return (
      <div className="page">
        {error || "Loading player..."}
      </div>
    );
  }

  return (
    <div className="playerpage">

      <Link
        to={"/movie/" + id}
        className="textbutton"
      >
        <ArrowLeft size={16} />
        Back to details
      </Link>

      <h2>{m.title}</h2>

      {m.videoUrl ? (
        <video
          controls
          autoPlay
          playsInline
          className="video"
          src={m.videoUrl}
          onPause={save}
          onEnded={save}
        >
          Your browser does not support video playback.
        </video>
      ) : (
        <p className="muted">
          Video not available for this title yet.
        </p>
      )}

      <p className="muted">
        Demo playback uses sample video. Replace it with
        video content you own or are licensed to stream.
      </p>

    </div>
  );
}

// MY LIST
function MyList() {
  const { profile } = useApp();
  const [list, setList] = useState([]);

  useEffect(() => {
    if (profile) {
      api.get("/user/watchlist", {
        headers: { "x-profile-id": profile._id }
      })
        .then(r => setList(r.data))
        .catch(() => {});
    }
  }, [profile]);

  return (
    <main className="page">

      <div className="section-heading">
        <div>
          <small>YOUR COLLECTION</small>
          <h2>My List<i>.</i></h2>
        </div>
      </div>

      <div className="grid">
        {list.map(m => (
          <MovieCard key={m._id} movie={m} />
        ))}
      </div>

      {!list.length && (
        <p className="muted">
          Your watchlist is empty. Add a title to save it here.
        </p>
      )}

    </main>
  );
}

// ADMIN
function Admin() {
  const [stats, setStats] = useState(null);
  const [movies, setMovies] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    poster: "",
    backdrop: "",
    videoUrl: "",
    year: 2025,
    genre: "Drama"
  });

  const [msg, setMsg] = useState("");

  async function load() {
    const [s, m] = await Promise.all([
      api.get("/admin/stats"),
      api.get("/movies")
    ]);

    setStats(s.data);
    setMovies(m.data);
  }

  useEffect(() => {
    load().catch(e => setMsg(e.message));
  }, []);

  async function add(e) {
    e.preventDefault();

    try {
      await api.post("/admin/movies", {
        ...form,
        genre: form.genre.split(",").map(x => x.trim())
      });

      setMsg("Movie added.");
      await load();

    } catch (e) {
      setMsg(e.message);
    }
  }

  async function remove(id) {
    if (!confirm("Delete this movie?")) return;

    try {
      await api.delete("/admin/movies/" + id);
      await load();
    } catch (e) {
      setMsg(e.message);
    }
  }

  return (
    <main className="page admin">

      <div className="section-heading">
        <div>
          <small>CONTROL CENTRE</small>
          <h2>Admin dashboard<i>.</i></h2>
        </div>
        <LayoutDashboard />
      </div>

      {msg && <p className="muted">{msg}</p>}

      <div className="stats">
        {stats && [
          ["Users", stats.users],
          ["Movies", stats.movies],
          ["Watch activities", stats.activity]
        ].map(x => (
          <div className="stat" key={x[0]}>
            <small>{x[0]}</small>
            <b>{x[1]}</b>
          </div>
        ))}
      </div>

      <div className="admin-columns">

        <form className="panel" onSubmit={add}>
          <h3>Add a movie</h3>

          {[
            "title",
            "description",
            "poster",
            "backdrop",
            "videoUrl",
            "genre"
          ].map(k => (
            <input
              key={k}
              required
              placeholder={
                k === "videoUrl"
                  ? "Licensed video URL"
                  : k
              }
              value={form[k]}
              onChange={e =>
                setForm({ ...form, [k]: e.target.value })
              }
            />
          ))}

          <button className="button red">
            Save movie
          </button>
        </form>

        <div className="panel">
          <h3>Manage catalogue</h3>

          {movies.map(m => (
            <div className="admin-row" key={m._id}>
              <span>{m.title}</span>

              <button
                className="iconbutton danger"
                onClick={() => remove(m._id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}

// APP SHELL
function AppShell() {
  return (
    <>
      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<AuthPage />} />

        <Route
          path="/register"
          element={<AuthPage register />}
        />

        <Route
          path="/profiles"
          element={
            <Protected>
              <Profiles />
            </Protected>
          }
        />

        <Route
          path="/movie/:id"
          element={<MovieDetails />}
        />

        <Route
          path="/watch/:id"
          element={
            <Protected>
              <Player />
            </Protected>
          }
        />

        <Route
          path="/my-list"
          element={
            <Protected>
              <MyList />
            </Protected>
          }
        />

        <Route
          path="/admin"
          element={
            <Protected admin>
              <Admin />
            </Protected>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      <footer>
        <b>STREAMFLIX</b>
        <p>Stories worth staying in for.</p>
        <small>
          Educational demo project · © 2026 StreamFlix
        </small>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
