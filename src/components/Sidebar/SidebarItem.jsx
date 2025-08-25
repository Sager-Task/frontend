import { ListItem, ListItemText, Box, Typography } from "@mui/material";
import { isDroneGreen } from "../../utils/droneUtils";

const SidebarItem =({ drone, selected, onClick, bgcolor }) =>{
  return (
    <ListItem
      button
      selected={selected}
      onClick={onClick}
      sx={{ bgcolor: selected ? "#493b3bff" : "#111" }}
    >
      <ListItemText
        primary={drone.name}
        secondary={
          <Box>
            <Box display={"flex"} gap={12} marginBottom={2} marginTop={2}>
              <Typography
                display={"grid"}
                variant="body2"
                color="white"
                fontSize={12}
              >
                Serial:
                <div>{drone.pilot}</div>
              </Typography>

              <Typography
                display={"grid"}
                variant="body2"
                color="white"
                fontSize={12}
              >
                Registration:
                <div>{drone.registration}</div>
              </Typography>
            </Box>

            <Box display={"flex"} gap={12}>
              <Typography
                display={"grid"}
                variant="body2"
                color="white"
                fontSize={12}
              >
                Pilot:
                <div>{drone.pilot}</div>
              </Typography>

              <Typography
                display={"grid"}
                variant="body2"
                color="white"
                fontSize={12}
              >
                Organization:
                <div>{drone.organization}</div>
              </Typography>
            </Box>
          </Box>
        }
      />

      <Box
        sx={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          bgcolor: isDroneGreen(drone.registration) ? "limegreen" : "red",
        }}
      />
    </ListItem>
  );
}


export default SidebarItem;
