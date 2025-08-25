import { Box, List, Typography, Divider } from "@mui/material";
import SidebarItem from "./SidebarItem";

const Sidebar = ({ drones, selectedDrone, onSelectDrone }) => {
  return (
    <Box sx={{ width: 300, bgcolor: "#111", color: "white" }}>
      <Typography variant="h6" sx={{ p: 2 }}>
        Drone Flying
      </Typography>
      <Divider sx={{ bgcolor: "grey.700" }} />
      <List>
        {drones.map((drone) => (
          <SidebarItem
            key={drone.id}
            drone={drone}
            selected={selectedDrone?.id === drone.id}
            onClick={() => onSelectDrone(drone)}
            bgcolor="#111"
          />
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;
