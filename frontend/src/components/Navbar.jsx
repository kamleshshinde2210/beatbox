export default function Navbar({
  search,
  setSearch,
  openLogin,
  openSignup,
  user,
  setUser,
}) {
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div className="navbar">
      {/* SEARCH BAR */}
      <input
        className="search"
        placeholder="Search songs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* RIGHT SIDE */}
      <div>
        {!user ? (
          <>
            <button
              type="button"
              className="auth-btn login-btn"
              onClick={openLogin}
            >
              Login
            </button>

            <button
              type="button"
              className="auth-btn signup-btn"
              onClick={openSignup}
            >
              Sign Up
            </button>
          </>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {/* profile circle */}
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                background: "#1db954",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: "bold",
                color: "black",
              }}
            >
              {user.email?.charAt(0).toUpperCase()}
            </div>

            {/* user email */}
            <span style={{ fontSize: "14px", color: "#fff" }}>
              {user.email}
            </span>

            {/* logout */}
            <button
              className="login-btn"
              onClick={handleLogout}
              style={{ marginLeft: "10px" }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
