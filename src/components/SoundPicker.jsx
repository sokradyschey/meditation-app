import React from "react";

function SoundPicker({ onSoundSelect }) {
  const sounds = [
    { label: "Rain", sound: "./sounds/rain.mp3", video: "./video/rain.mp4", icon: "./svg/rain.svg" },
    { label: "Beach", sound: "./sounds/beach.mp3", video: "./video/beach.mp4", icon: "./svg/beach.svg" },
  ];

  return (
    <div className="sound-picker">
      {sounds.map((s) => (
        <button
          key={s.label}
          onClick={() => onSoundSelect({ sound: s.sound, video: s.video })}
        >
          <img src={s.icon} alt={s.label} />
        </button>
      ))}
    </div>
  );
}

export default SoundPicker;
