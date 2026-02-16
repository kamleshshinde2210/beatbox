export default function SongCard({ song, onClick, onAdd, onLike, liked }) {
  return (
    <div className="card" onClick={() => onClick(song)}>
      <div>
        <img
          src={song.artworkUrl100.replace("100x100", "500x500")}
          className="cover"
          alt={song.trackName}
        />

        <h4>{song.trackName}</h4>
        <p>{song.artistName}</p>
      </div>

      <div className="card-actions">
        <button
          className="library-btn"
          onClick={(e) => {
            e.stopPropagation();
            onAdd(song);
          }}
        >
          Add
        </button>

        <button
          className={`like-btn ${liked ? "liked" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onLike(song);
          }}
        >
          ♥
        </button>
      </div>
    </div>
  );
}
