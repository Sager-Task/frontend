import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Badge,
  Avatar,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import LanguageIcon from "@mui/icons-material/Language";
import CropFreeIcon from "@mui/icons-material/CropFree"; 

const HeaderBar = () => {
  return (
 <AppBar position="static" sx={{ backgroundColor: "#111", height: 60 }}>
  <Toolbar sx={{ display: "flex", justifyContent: "space-between", minHeight: 60 }}>
    <Box display="flex" alignItems="center" fontSize={25}>
      {/* <img
        src="/logo.png"
        alt="SAGER"
        style={{ height: 40, marginRight: 16 }}
      /> */}
      SAGER
    </Box>

    <Box display="flex" alignItems="center" gap={2}>
      <IconButton color="inherit">
        <CropFreeIcon />
      </IconButton>
      <IconButton color="inherit">
        <LanguageIcon />
      </IconButton>
      <IconButton color="inherit">
        <Badge badgeContent={8} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Box textAlign="left">
        <Typography variant="body1">Hello, Mohammed Omar</Typography>
        <Typography variant="caption" color="grey.500">
          Technical Support
        </Typography>
      </Box>
      <Avatar alt="User" src="" />
    </Box>
  </Toolbar>
</AppBar>

  );
};

export default HeaderBar;
