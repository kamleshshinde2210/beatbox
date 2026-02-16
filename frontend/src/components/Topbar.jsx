export default function Topbar({ search, setSearch }) {
  return (
    <div className="topbar">
      <input
        className="search"
        placeholder="Search songs or artists..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
