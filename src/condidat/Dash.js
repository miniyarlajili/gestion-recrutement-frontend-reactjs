import React, { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Button, Drawer, List, ListItem, ListItemIcon, ListItemText, Box, Typography, Divider, IconButton, Avatar, Badge, Menu, MenuItem } from "@mui/material";
import { Home, MessageCircle, Bell, LogOut, Lock } from "lucide-react"; // Ajout du Lock pour l'icône
import { io } from "socket.io-client";
import { BarChart } from 'lucide-react';
const socket = io("http://localhost:5000");

export function CandidateDashboard() {
  const navigate = useNavigate();
  const [notificationCount, setNotificationCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);

  const menuItems = [
    { text: "Offres de Stage", icon: <Home size={20} />, path: "/offre" },
    { text: "statistique", icon: <BarChart size={20} />, path: "/dashboard" },
    { text: "Candidature", icon: <Home size={20} />, path: "/candidature" },
  ];

  useEffect(() => {
    const candidatId = localStorage.getItem("candidatId");
    if (candidatId) {
      socket.emit("joinCandidatRoom", candidatId);
    }

    socket.on("entretienNotification", (data) => {
      setNotifications(prev => [data, ...prev]);
      setNotificationCount(prev => prev + 1);
    });

    return () => {
      socket.off("entretienNotification");
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleNotificationClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleUpdatePassword = () => {
    navigate("/Update");  // Redirige vers la page de mise à jour du mot de passe
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", flexDirection: "column" }}>
      {/* Navbar */}
      <AppBar position="fixed" sx={{ backgroundColor: "#60A5FA", boxShadow: "none", zIndex: 1201, borderBottom: "1px solid rgba(255, 255, 255, 0.3)" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "flex-end", padding: "0 24px", height: "70px" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Icône Notification */}
            <IconButton sx={{ color: "#fff" }} onClick={handleNotificationClick}>
              <Badge badgeContent={notificationCount} color="error">
                <Bell size={24} />
              </Badge>
            </IconButton>

            {/* Menu déroulant des notifications */}
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
              <Typography sx={{ padding: "8px 16px", fontWeight: "bold" }}>Notifications</Typography>
              <Divider />
              {notifications.length === 0 ? (
                <MenuItem disabled>Aucune notification</MenuItem>
              ) : (
                notifications.map((notif, index) => (
                  <MenuItem key={index}>
                    📅 {notif.jour} {notif.date} 🕑 {notif.heure} 📍 {notif.lieu}
                  </MenuItem>
                ))
              )}
            </Menu>

            {/* Avatar + Déconnexion */}
            <IconButton sx={{ color: "#fff" }} onClick={handleUpdatePassword}>
              <Avatar sx={{ width: 36, height: 36, backgroundColor: "rgba(255, 255, 255, 0.3)", color: "#fff" }}>
                C
              </Avatar>
            </IconButton>

            {/* Icône Mise à jour du mot de passe */}
            <IconButton sx={{ color: "#fff" }} onClick={handleUpdatePassword}>
              <Lock size={20} /> {/* Icône pour la mise à jour du mot de passe */}
            </IconButton>

            {/* Déconnexion */}
            <IconButton onClick={handleLogout} sx={{ color: "#fff" }}>
              <LogOut size={20} />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            backgroundColor: "#fff",
            color: "#000",
            borderRight: "none",
            boxShadow: "2px 0 10px rgba(0, 0, 0, 0.05)"
          },
        }}
      >
        <Toolbar sx={{ height: "70px" }} />
        <Box sx={{ padding: "24px 16px", backgroundColor: "#fff", color: "#1E3A8A", marginBottom: "16px", borderBottom: "1px solid #E2E8F0" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>Espace Candidat</Typography>
          <Typography variant="body2" sx={{ color: "#64748B" }}>Bienvenue, Candidat</Typography>
        </Box>
        <Divider sx={{ backgroundColor: "#E2E8F0", margin: "0 16px" }} />
        <List sx={{ padding: "8px" }}>
          {menuItems.map((item, index) => (
            <ListItem button key={index} component={Link} to={item.path}>
              <ListItemIcon sx={{ color: "#64748B", minWidth: "40px" }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} sx={{ color: "#334155" }} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Footer */}
      <Box sx={{ width: "100%", padding: "16px", backgroundColor: "#fff", color: "#64748B", textAlign: "center", borderTop: "1px solid #E2E8F0", marginLeft: "240px" }}>
        © {new Date().getFullYear()} Tous droits réservés
      </Box>
    </div>
  );
}
