import React, { useState, useEffect } from "react";
import StatusIndicator from "./components/StatusIndicator";
import "./styles.css";

const App = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [lastChanged, setLastChanged] = useState(
    new Date().toLocaleTimeString()
  );

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setLastChanged(new Date().toLocaleTimeString());
      // Optional: play sound or toast
      // new Audio('online-sound.mp3').play();
    };

    const handleOffline = () => {
      setIsOnline(false);
      setLastChanged(new Date().toLocaleTimeString());
      // Optional: play sound or toast
      // new Audio('offline-sound.mp3').play();
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Cleanup event listeners on unmount
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div className="app-container">
      <h1>Online Status Tracker</h1>
      <StatusIndicator isOnline={isOnline} lastChanged={lastChanged} />
    </div>
  );
};

export default App;

