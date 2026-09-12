import React, { useState } from "react";
import Player from "./components/Player";
import TimeSelect from "./components/TimeSelect";
import SoundPicker from "./components/SoundPicker";

function App() {
  const [selectedSound] = useState({
    sound: [
      "./sounds/rain.mp3", 
      "./sounds/beach.mp3"
    ],
    video: [
      "./sounds/rain.mp4", 
      "./sounds/beach.mp4"
    ],
  });

  const [selectedTime, setSelectedTime] = useState(120); // default 2 min

  return (
    <div className="app">
      <TimeSelect onTimeSelect={setSelectedTime} />
      <Player sound={selectedSound.sound} video={selectedSound.video} duration={selectedTime} />
    </div>
  );
}

export default App;
