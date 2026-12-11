"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const tracks = [
  { title: "Hell Again", file: `${basePath}/media/hell-again.mp3` },
  { title: "Disturbed Man", file: `${basePath}/media/disturbed-man.mp3` },
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
}

export default function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);

  async function togglePlayback(index: number) {
    const player = audio.current;
    if (!player) return;
    setError(false);
    if (selected === index && !player.paused) {
      player.pause();
      return;
    }
    if (selected !== index) {
      player.src = tracks[index].file;
      setSelected(index);
      setTime(0);
      setDuration(0);
    }
    try { await player.play(); } catch { setError(true); }
  }

  return <div className="music-player">
    <div className="music-art">
      <Image src={`${basePath}/media/palco.jpg`} alt="Over the Fence em apresentação ao vivo" fill sizes="(max-width: 700px) 100vw, 45vw" />
      <div className="music-art-content"><span>OVER THE FENCE / LIVE SESSION</span><strong>DEIXE<br />O SOM<br /><em>FALAR.</em></strong><span>REDHAZE　✳　 SOM AUTORAL</span></div>
    </div>
    <div className="music-controls">
      <div className="music-controls-heading"><span>LIVE SESSION BY REDHAZE</span><span>02 FAIXAS</span></div>
      <div className="music-tracks">{tracks.map((track, index) => <button type="button" className={`music-track ${selected === index ? "is-selected" : ""}`} key={track.file} onClick={() => void togglePlayback(index)} aria-label={`${selected === index && playing ? "Pausar" : "Reproduzir"} ${track.title}`}>
        <span className="music-track-number">0{index + 1}</span><span className="music-track-name"><strong>{track.title}</strong><small>OVER THE FENCE / AUTORAL</small></span><span className="music-play" aria-hidden="true">{selected === index && playing ? "Ⅱ" : "▶"}</span>
      </button>)}</div>
      <audio ref={audio} src={tracks[0].file} preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onTimeUpdate={event => setTime(event.currentTarget.currentTime)} onLoadedMetadata={event => setDuration(event.currentTarget.duration)} onError={() => setError(true)} />
      <div className="music-progress"><div className="music-progress-label"><span>TOCANDO AGORA / {tracks[selected].title}</span><span>{formatTime(time)} / {formatTime(duration)}</span></div><input type="range" aria-label={`Posição de reprodução de ${tracks[selected].title}`} min={0} max={duration || 0} step="0.1" value={Math.min(time, duration || 0)} disabled={!duration} onChange={event => { if (audio.current) audio.current.currentTime = Number(event.target.value); setTime(Number(event.target.value)); }} /></div>
      {error && <p className="music-error" role="alert">Não foi possível reproduzir a faixa. Tente novamente.</p>}
    </div>
  </div>;
}
