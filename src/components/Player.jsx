import React, { useRef, useState, useEffect } from "react";

function Player({ sound, video, duration }) {
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration, sound, video]);

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsPlaying(false);
            audioRef.current.pause();
            videoRef.current.pause();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const togglePlay = () => {
    const audio = audioRef.current;
    const vid = videoRef.current;
    if (isPlaying) {
      audio.pause();
      vid.pause();
    } else {
      audio.play();
      vid.play();
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="player-container">
      <div className="vid-container">
        <video ref={videoRef} loop muted>
          <source src={video} type="video/mp4" />
        </video>
      </div>

      <audio ref={audioRef}>
        <source src={sound} type="audio/mp3" />
      </audio>

      <img
        src={isPlaying ? "./svg/pause.svg" : "./svg/play.svg"}
        className="play"
        onClick={togglePlay}
        alt="Play toggle"
      />
      <img
        src="./svg/replay.svg"
        className="replay"
        alt="Replay"
        onClick={() => {
          setTimeLeft(duration);
          audioRef.current.currentTime = 0;
          videoRef.current.currentTime = 0;
          setIsPlaying(false);
        }}
      />

      <h3 className="time-display">{formatTime(timeLeft)}</h3>
    </div>
  );
}

export default Player;
