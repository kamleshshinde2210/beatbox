export default function Sidebar({ changePage }) {
  return (
    <div className="sidebar">
      <div className="logo">🎵 Beat-Box</div>

      <div className="side-item" onClick={() => changePage("home")}>
        Home
      </div>

      <div className="side-item" onClick={() => changePage("library")}>
        Your Library
      </div>

      <div className="side-item" onClick={() => changePage("liked")}>
        ❤️ Liked Songs
      </div>
    </div>
  );
}
