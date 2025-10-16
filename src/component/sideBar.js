import { Link, Outlet, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Button, Drawer, List, ListItem, ListItemIcon, ListItemText, Box, Typography, Divider, IconButton, Avatar } from "@mui/material";
import { Home, MessageCircle, Search, User, FilePlus, CheckCircle, Calendar, Heart, LogOut, Lock } from "lucide-react";

export function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { text: "Offres", icon: <Home size={20} />, path: "/offres" },
    // { text: "Messagerie", icon: <MessageCircle size={20} />, path: "/chat/candidat" },
    { text: "Recherche Candidats", icon: <Search size={20} />, path: "/condidatsearch" },
    { text: "Réponses", icon: <CheckCircle size={20} />, path: "/reponse" },
    { text: "Favoris", icon: <Heart size={20} />, path: "/favori" },
    // { text: "UpdateRoleForm", icon: <Heart size={20} />, path: "/updaterole" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleUpdatePassword = () => {
    navigate("/Update");  // Redirige vers la page de mise à jour du mot de passe
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", flexDirection: "column" }}>
      {/* Navbar - Bleu doux */}
      <AppBar 
        position="fixed" 
        sx={{ 
          backgroundColor: "#60A5FA", // Bleu clair doux
          boxShadow: "none", 
          zIndex: 1201,
          borderBottom: "1px solid rgba(255, 255, 255, 0.3)"
        }}
      >
        <Toolbar sx={{ 
          display: "flex", 
          justifyContent: "flex-end", 
          padding: "0 24px",
          height: "70px"
        }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <IconButton sx={{ color: "#fff" }}>
              <Avatar sx={{ 
                width: 36, 
                height: 36, 
                backgroundColor: "rgba(255, 255, 255, 0.3)",
                color: "#fff"
              }}>
                R
              </Avatar>
            </IconButton>
            <IconButton 
              onClick={handleUpdatePassword}  // Ajoutez ici le gestionnaire de clic pour l'icône
              sx={{ 
                color: "#fff",
                '&:hover': {
                  backgroundColor: "rgba(255, 255, 255, 0.2)"
                }
              }}
            >
              <Lock size={20} />  {/* Icône "updatepassword" */}
            </IconButton>
            <IconButton 
              onClick={handleLogout}
              sx={{ 
                color: "#fff",
                '&:hover': {
                  backgroundColor: "rgba(255, 255, 255, 0.2)"
                }
              }}
            >
              <LogOut size={20} />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar moderne */}
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { 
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
        
        <Box sx={{ 
          padding: "24px 16px 16px 16px",
          backgroundColor: "#fff", // Fond blanc comme demandé
          color: "#1E3A8A", // Texte bleu foncé pour contraste
          marginBottom: "16px",
          borderBottom: "1px solid #E2E8F0"
        }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "black" }}>Espace Recruteur</Typography>
          <Typography variant="body2" sx={{ color: "#64748B" }}>Bienvenue, Admin</Typography>
        </Box>

        <Divider sx={{ backgroundColor: "#E2E8F0", margin: "0 16px" }} />

        <List sx={{ padding: "8px" }}>
          {menuItems.map((item, index) => (
            <ListItem
              button
              key={index}
              component={Link}
              to={item.path}
              sx={{
                padding: "10px 16px",
                borderRadius: "8px",
                margin: "4px 8px",
                transition: "all 0.2s ease",
                '&:hover': { 
                  backgroundColor: "#F1F5F9",
                  '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
                    color: "#60A5FA" // Même bleu que la navbar
                  }
                },
                '&.Mui-selected': {
                  backgroundColor: "#EFF6FF",
                  '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
                    color: "#60A5FA",
                    fontWeight: 600
                  }
                }
              }}
            >
              <ListItemIcon sx={{ color: "#64748B", minWidth: "40px" }}>{item.icon}</ListItemIcon>
              <ListItemText 
                primary={item.text} 
                sx={{ 
                  color: "#334155", 
                  fontWeight: 500,
                  '& .MuiTypography-root': {
                    fontSize: "0.875rem"
                  }
                }} 
              />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Contenu principal moderne */}
      <main style={{ 
        flexGrow: 1, 
        paddingTop: "70px", 
        paddingLeft: "240px", 
        backgroundColor: "#F8FAFC",
        overflowY: "auto"
      }}>
        <Box sx={{ 
          padding: "24px", 
          minHeight: "calc(100vh - 70px)",
          maxWidth: "1400px",
          margin: "0 auto"
        }}>
          <Box sx={{ 
            backgroundColor: "#fff", 
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            padding: "24px",
            marginBottom: "24px"
          }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: "#1E293B", marginBottom: "8px" }}>
              Tableau de bord
            </Typography>
            <Typography variant="body1" sx={{ color: "#64748B" }}>
              Gérez vos offres, candidats et entretiens en un seul endroit.
            </Typography>
          </Box>
          
          <Outlet />
        </Box>
      </main>

      {/* Footer minimaliste */}
      <Box sx={{ 
        width: "100%", 
        padding: "16px", 
        backgroundColor: "#fff", 
        color: "#64748B", 
        textAlign: "center",
        borderTop: "1px solid #E2E8F0",
        fontSize: "0.75rem",
        marginLeft: "240px"
      }}>
        © {new Date().getFullYear()} Tous droits réservés
      </Box>
    </div>
  );
}
