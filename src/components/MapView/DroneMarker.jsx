import { Marker } from "react-map-gl";
import { isDroneGreen } from "../../utils/droneUtils";

export default function DroneMarker({ drone, onClick }) {
  return (
    <Marker longitude={drone.lng} latitude={drone.lat} anchor="center">
      <div
        onClick={() => onClick(drone)}
        style={{
          width: 20,
          height: 20,
          transform: `rotate(${drone.yaw}deg)`,
          backgroundColor: isDroneGreen(drone.registration)
            ? "limegreen"
            : "red",
          borderRadius: "50%",
          cursor: "pointer",
        }}
      />
    </Marker>
  );
}
