import React, { useState, useEffect } from "react";
import { Box, AppBar, Toolbar, Typography, Badge } from "@mui/material";
import HeaderBar from "../components/Header/HeaderBar";
import Sidebar from "../components/Sidebar/Sidebar";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});
const DroneDashboard = () => {
  const [drones, setDrones] = useState([]);
  const [selectedDrone, setSelectedDrone] = useState(null);
  useEffect(() => {
    fetch("http://localhost:9013/api/drones")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        const dronesArray = data.features.map((feature, index) => ({
          id: index,
          name: feature.properties.Name,
          status: "active",
          latitude: feature.geometry.coordinates[1],
          longitude: feature.geometry.coordinates[0],
          organization: feature.properties.organization,
          pilot: feature.properties.pilot,
          registration: feature.properties.registration,
          serial: feature.properties.serial,
          yaw: feature.properties.yaw,
        }));
        console.log("Transformed drones:", dronesArray);
        setDrones(dronesArray);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <HeaderBar />
      <Box display="flex">
        {/* Sidebar */}
        <Sidebar
          drones={drones}
          selectedDrone={selectedDrone}
          onSelectDrone={setSelectedDrone}
        />

        {/* Map */}
        <Box flex={1} height="100vh">
          <MapContainer
            center={[31.19111, 35.9284]}
            zoom={8}
            style={{ width: "100%", height: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            {drones.map((drone) => (
              <Marker
                key={drone.id}
                position={[drone.latitude, drone.longitude]}
                eventHandlers={{
                  click: () => setSelectedDrone(drone),
                }}
              >
                <Popup>
                  <Typography variant="subtitle2">
                    {drone.name} <br />
                    Status: {drone.status}
                  </Typography>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </Box>
      </Box>
    </>
  );
};

export default DroneDashboard;
