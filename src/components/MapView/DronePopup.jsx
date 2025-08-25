import { Popup } from "react-map-gl";
import { Typography } from "@mui/material";

export default function DronePopup({ drone, onClose }) {
  return (
    <Popup
      longitude={drone.lng}
      latitude={drone.lat}
      onClose={onClose}
      anchor="top"
    >
      <Typography variant="subtitle2">{drone.name}</Typography>
      <Typography variant="body2">
        Altitude: {drone.altitude} m
      </Typography>
      <Typography variant="body2">
        Flight Time: {drone.flightTime}
      </Typography>
    </Popup>
  );
}
