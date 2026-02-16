import { useRef, useState, useEffect } from "react";

export default function Player({ song, songs, setCurrentSong }) {
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (song && audioRef.current) {
      audioRef.current.play();
      setPlaying(true);
    }
  }, [song]);

  if (!song) return null;

  // ===== PLAY / PAUSE =====
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  // ===== RESTART SONG =====
  const restartSong = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    audioRef.current.play();
    setPlaying(true);
  };

  // ===== PREVIOUS SONG =====
  const playPrevious = () => {
    const index = songs.findIndex((s) => s.trackId === song.trackId);

    if (index > 0) {
      setCurrentSong(songs[index - 1]);
    } else {
      // no previous → restart same song
      restartSong();
    }
  };

  // ===== NEXT SONG =====
  const playNext = () => {
    const index = songs.findIndex((s) => s.trackId === song.trackId);

    if (index < songs.length - 1) {
      setCurrentSong(songs[index + 1]);
    } else {
      // no next → restart same song
      restartSong();
    }
  };

  // ===== PROGRESS =====
  const handleTimeUpdate = () => {
    const current = audioRef.current.currentTime;
    const total = audioRef.current.duration || 0;
    setProgress((current / total) * 100);
  };

  const formatTime = (time) => {
    if (!time) return "0:00";
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="player">
      {/* hidden audio */}
      <audio
        ref={audioRef}
        src={song.previewUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => setDuration(audioRef.current.duration)}
      />

      {/* LEFT */}
      <div className="player-left">
        <img src={song.artworkUrl100} alt="" />
        <div>
          <h4>{song.trackName}</h4>
          <p>{song.artistName}</p>
        </div>
      </div>

      {/* CENTER */}
      <div className="player-center">
        <div className="controls">
          <button onClick={restartSong}>⟲</button>

          <button onClick={playPrevious}>⏮</button>

          <button className="play-btn" onClick={togglePlay}>
            {playing ? "⏸" : "▶"}
          </button>

          <button onClick={playNext}>⏭</button>
        </div>

        <div className="progress-row">
          <span>{formatTime(audioRef.current?.currentTime)}</span>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* RIGHT */}
      <div className="player-right">🎵 Beat-Box</div>
    </div>
  );
}
