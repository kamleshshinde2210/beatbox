export default function ArtistCard({ artist }) {
  return (
    <div className="card">
      <img src={artist.artworkUrl100} className="artist-img" />
      <h4>{artist.artistName}</h4>
    </div>
  );
}
