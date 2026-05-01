import React from "react";
import axios from "axios";

function EmergencyButton() {
  const sendEmergency = async () => {
    const token = localStorage.getItem("token");

    navigator.geolocation.getCurrentPosition(async (pos) => {
      const location = `${pos.coords.latitude},${pos.coords.longitude}`;

      try {
        await axios.post(
          "http://localhost:4000/emergency/send-matrix", // ✅ CORRECT URL
          {
            name: "ardra",
            type: "Emergency",
            location,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("🚨 Emergency alert sent to Matrix!");
      } catch (error) {
        console.error("Error:", error.response?.data || error.message);
        alert("❌ Failed to send emergency alert.");
      }
    });
  };

  return (
    <button
      onClick={sendEmergency}
      style={{ padding: 20, background: "red", color: "white" }}
    >
      🚨 EMERGENCY
    </button>
  );
}

export default EmergencyButton;
