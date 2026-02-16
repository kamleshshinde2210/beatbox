import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import SongCard from "./components/SongCard";
import SongDetail from "./components/SongDetail";
import Player from "./components/Player";

function App() {
  /* ================= STATE ================= */

  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("arijit");

  const [songs, setSongs] = useState([]);
  const [artists, setArtists] = useState([]);

  const [selectedSong, setSelectedSong] = useState(null);
  const [currentSong, setCurrentSong] = useState(null);

  const [library, setLibrary] = useState([]);
  const [likedSongs, setLikedSongs] = useState([]);

  const [artistView, setArtistView] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [artistSongs, setArtistSongs] = useState([]);
  const [artistSearch, setArtistSearch] = useState("");

  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  const [showLogin, setShowLogin] = useState(!user);
  const [showSignup, setShowSignup] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [warning, setWarning] = useState(false);
  const [authError, setAuthError] = useState("");

  /* ================= FETCH SONGS ================= */

  useEffect(() => {
    const term = search.trim() === "" ? "arijit" : search;

    fetch(`https://itunes.apple.com/search?term=${term}&entity=song&limit=20`)
      .then((res) => res.json())
      .then((data) => setSongs(data.results || []));
  }, [search]);

  /* ================= FETCH ARTISTS ================= */

  useEffect(() => {
    const term = search.trim() === "" ? "arijit" : search;

    fetch(
      `https://itunes.apple.com/search?term=${term}&entity=musicArtist&limit=20`,
    )
      .then((res) => res.json())
      .then((data) => setArtists(data.results || []));
  }, [search]);

  /* ================= LOAD USER DATA ================= */

  useEffect(() => {
    if (!user?._id) return;

    axios
      .get(`http://localhost:5000/api/user/${user._id}`)
      .then((res) => {
        setLibrary(res.data.library || []);
        setLikedSongs(res.data.likedSongs || []);
      })
      .catch(() => {});
  }, [user]);

  /* ================= VALIDATION ================= */

  const validateEmail = (mail) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);

  const validateForm = () => {
    if (!validateEmail(email)) {
      setAuthError("Please enter a valid email address.");
      return false;
    }

    if (password.length < 6) {
      setAuthError("Password must be at least 6 characters.");
      return false;
    }

    setAuthError("");
    return true;
  };

  /* ================= HELPERS ================= */

  const requireLogin = () => {
    if (!user) {
      setWarning(true);
      setTimeout(() => setWarning(false), 2000);
      setShowLogin(true);
      return true;
    }
    return false;
  };

  const changePage = (newPage) => {
    if ((newPage === "library" || newPage === "liked") && requireLogin())
      return;

    setPage(newPage);
    setSelectedSong(null);
    setArtistView(false);
  };

  const openSong = (song) => {
    if (requireLogin()) return;

    setSelectedSong(song);
    setCurrentSong(song);
  };

  /* ================= LIBRARY ================= */

  const addToLibrary = async (song) => {
    if (requireLogin()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/user/library", {
        userId: user._id,
        song,
      });

      setLibrary(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= LIKED ================= */

  const toggleLike = async (song) => {
    if (requireLogin()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/user/liked", {
        userId: user._id,
        song,
      });

      setLikedSongs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const isLiked = (id) => likedSongs.some((s) => s.trackId === id);

  /* ================= ARTISTS ================= */

  const openArtist = (artist) => {
    setSelectedArtist(artist);
    setArtistView(true);

    fetch(
      `https://itunes.apple.com/lookup?id=${artist.artistId}&entity=song&limit=50`,
    )
      .then((res) => res.json())
      .then((data) => setArtistSongs(data.results.slice(1)));
  };

  const filteredArtistSongs = artistSongs.filter((s) =>
    s.trackName?.toLowerCase().includes(artistSearch.toLowerCase()),
  );

  /* ================= AUTH ================= */

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      setUser(res.data.user);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setShowLogin(false);
      setAuthError("");
    } catch {
      setAuthError("Invalid email or password.");
    }
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    try {
      await axios.post("http://localhost:5000/api/auth/signup", {
        email,
        password,
      });

      // ❌ DO NOT auto login
      // setUser(res.data.user);
      // localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✅ show login page after signup
      setShowSignup(false);
      setShowLogin(true);

      setEmail("");
      setPassword("");
      setAuthError("");

      alert("Signup successful! Please login.");
    } catch {
      setAuthError("Signup failed. Try another email.");
    }
  };

  /* ================= UI ================= */

  return (
    <div className="app">
      {user && <Sidebar changePage={changePage} />}

      <div className="main">
        {user && (
          <Navbar
            search={search}
            setSearch={setSearch}
            user={user}
            setUser={setUser}
          />
        )}

        {user && page === "home" && (
          <>
            {!selectedSong && !artistView && (
              <>
                <h2 style={{ padding: "0 20px" }}>Songs</h2>
                <div className="grid">
                  {songs.map((song) => (
                    <SongCard
                      key={song.trackId}
                      song={song}
                      onClick={openSong}
                      onAdd={addToLibrary}
                      onLike={toggleLike}
                      liked={isLiked(song.trackId)}
                    />
                  ))}
                </div>

                <h2 style={{ padding: "20px" }}>Artists</h2>
                <div className="artist-grid">
                  {artists.map((artist) => (
                    <div
                      key={artist.artistId}
                      className="artist-card"
                      onClick={() => openArtist(artist)}
                    >
                      <div className="artist-circle">🎤</div>
                      <p>{artist.artistName}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {selectedSong && <SongDetail song={selectedSong} />}
          </>
        )}
      </div>

      {user && (
        <Player
          song={currentSong}
          songs={artistView ? filteredArtistSongs : songs}
          setCurrentSong={setCurrentSong}
        />
      )}

      {/* LOGIN */}
      {showLogin && (
        <div className="modal-bg">
          <div className="auth-container">
            <h2>Login</h2>

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {authError && <p className="auth-error">{authError}</p>}

            <button onClick={handleLogin}>Login</button>

            <p className="switch-text">
              Don’t have an account?
              <span
                onClick={() => {
                  setAuthError("");
                  setShowLogin(false);
                  setShowSignup(true);
                }}
              >
                Sign Up
              </span>
            </p>
          </div>
        </div>
      )}

      {/* SIGNUP */}
      {showSignup && (
        <div className="modal-bg">
          <div className="auth-container">
            <h2>Sign Up</h2>

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {authError && <p className="auth-error">{authError}</p>}

            <button onClick={handleSignup}>Sign Up</button>

            <p className="switch-text">
              Already have an account?
              <span
                onClick={() => {
                  setAuthError("");
                  setShowSignup(false);
                  setShowLogin(true);
                }}
              >
                Login
              </span>
            </p>
          </div>
        </div>
      )}

      {warning && <div className="warning">Login first!</div>}
    </div>
  );
}

export default App;
