import React from "react";
import { Box, Typography, Divider } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const C = {
  green: "#4CAF82",
  greenLight: "#A5D6B7",
  greenDark: "#2E7D5A",
  white: "#FFFFFF",
  dark: "#0F1E16",
  muted: "rgba(255,255,255,0.55)",
};

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: C.dark,
        color: C.white,
        borderTop: `4px solid ${C.green}`,
        py: 4,
        mt: 5,
        textAlign: "center",
      }}
    >
      {/* Logo */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.5, mb: 2 }}>
        <Box sx={{
          bgcolor: C.green, borderRadius: "50%",
          width: 40, height: 40,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <EmojiEventsIcon sx={{ color: C.white, fontSize: 22 }} />
        </Box>
        <Box sx={{ textAlign: "left" }}>
          <Typography sx={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700, fontSize: "1.3rem",
            color: C.white, lineHeight: 1,
          }}>
            SPORT<span style={{ color: C.green }}>SHOP</span>
          </Typography>
          <Typography sx={{ fontSize: "0.55rem", color: C.greenLight, letterSpacing: 3, fontFamily: "monospace" }}>
            TU MUNDO DEPORTIVO
          </Typography>
        </Box>
      </Box>

      {/* Contacto */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 4, flexWrap: "wrap", mb: 3 }}>
        <Typography variant="body2" sx={{ color: C.muted }}>📞 +57 3012578350</Typography>
        <Typography variant="body2" sx={{ color: C.muted }}>✉️ contacto@sporshop.com</Typography>
        <Typography variant="body2" sx={{ color: C.muted }}>📍 Medellín, Colombia</Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", maxWidth: 400, mx: "auto", mb: 2 }} />

      {/* Copyright */}
      <Typography variant="body2" sx={{ color: C.muted, fontSize: "0.78rem" }}>
        © {new Date().getFullYear()} <span style={{ color: C.green }}>SportHub</span> — Todos los derechos reservados
      </Typography>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap');
      `}</style>
    </Box>
  );
};
