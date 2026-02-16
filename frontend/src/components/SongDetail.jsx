export default function SongDetail({ song }) {
  if (!song) return null;

  return (
    <div className="detail-wrapper">
      <div className="detail-card">
        <img
          src={song.artworkUrl100.replace("100x100", "500x500")}
          alt=""
          className="detail-cover"
        />

        <h1 className="detail-title">{song.trackName}</h1>

        <h3 className="detail-artist">{song.artistName}</h3>

        <div className="detail-info">
          <p>
            <strong>Album:</strong> {song.collectionName}
          </p>
          <p>
            <strong>Genre:</strong> {song.primaryGenreName}
          </p>
          <p>
            <strong>Release:</strong>{" "}
            {new Date(song.releaseDate).toDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}
