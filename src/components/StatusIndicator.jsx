import React from "react";

const StatusIndicator = ({ isOnline, lastChanged }) => {
  const statusColor = isOnline ? "green" : "red";
  const statusText = isOnline ? "Online" : "Offline";

  return (
    <div className="status-indicator">
      <span
        className="status-dot"
        style={{ backgroundColor: statusColor }}
      ></span>
      <span className="status-text">{statusText}</span>
      {lastChanged && (
        <div className="last-changed">
          Last changed: {lastChanged}
        </div>
      )}
    </div>
  );
};

export default StatusIndicator;
