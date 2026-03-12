import React, { useState, useEffect } from "react";
import {
  Box, Container, Typography, Button, Avatar,
  IconButton, Divider, Chip
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

const C = {
  green: "#4CAF82",
  greenLight: "#E8F5EE",
  greenDark: "#2E7D5A",
  blue: "#1565C0",
  white: "#FFFFFF",
  dark: "#1A2E22",
  gray: "#F5F7F5",
  textMuted: "#6B7C72",
};

export const Myfavorities = () => {
  const navigate = useNavigate();
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    const guardados = JSON.parse(localStorage.getItem("misFavoritos") || "[]");
    setFavoritos(guardados);
  }, []);

  const eliminar = (id) => {
    const nuevos = favoritos.filter((p) => p.id !== id);
    setFavoritos(nuevos);
    localStorage.setItem("misFavoritos", JSON.stringify(nuevos));
  };

  const agregarAlCarrito = (product) => {
    const comprasActuales = JSON.parse(localStorage.getItem("misCompras") || "[]");
    const existe = comprasActuales.find((p) => p.id === product.id);
    if (existe) {
      localStorage.setItem("misCompras", JSON.stringify(
        comprasActuales.map((p) => p.id === product.id ? { ...p, cantidad: p.cantidad + 1 } : p)
      ));
    } else {
      localStorage.setItem("misCompras", JSON.stringify([...comprasActuales, { ...product, cantidad: 1 }]));
    }
    navigate("/Mybuys");
  };

  return (
    <Box sx={{ bgcolor: C.gray, minHeight: "100vh", pb: 6 }}>

      {/* Banner */}
      <Box sx={{
        background: `linear-gradient(135deg, ${C.greenDark} 0%, ${C.blue} 100%)`,
        py: 4, px: 2,
      }}>
        <Container sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <FavoriteIcon sx={{ color: "#E53935", fontSize: 30 }} />
          <Box>
            <Typography sx={{
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              fontSize: "1.8rem", color: C.white, letterSpacing: 2,
            }}>
              MIS FAVORITOS
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem" }}>
              {favoritos.length > 0 ? `${favoritos.length} producto(s) guardados` : "No tienes favoritos aún"}
            </Typography>
          </Box>
        </Container>
      </Box>

      <Container sx={{ py: 4, maxWidth: "600px !important" }}>

        {/* ── Lista vacía ── */}
        {favoritos.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8, bgcolor: C.white, borderRadius: 3 }}>
            <FavoriteIcon sx={{ fontSize: 64, color: "#ccc", mb: 2 }} />
            <Typography sx={{
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              fontSize: "1.3rem", color: C.dark, mb: 1,
            }}>
              No tienes favoritos aún
            </Typography>
            <Typography sx={{ color: C.textMuted, mb: 3 }}>
              Guarda productos desde la tienda deportiva
            </Typography>
            <Button
              startIcon={<ArrowBackIcon />}
              variant="contained"
              onClick={() => navigate("/Articles")}
              sx={{
                bgcolor: C.greenDark, borderRadius: "25px",
                fontFamily: "'Oswald', sans-serif", letterSpacing: 1,
                "&:hover": { bgcolor: C.green },
              }}
            >
              IR A ARTÍCULOS
            </Button>
          </Box>
        )}

        {/* ── Lista de favoritos ── */}
        {favoritos.length > 0 && (
          <Box sx={{ bgcolor: C.white, borderRadius: 3, p: 3 }}>
            {favoritos.map((item, i) => (
              <Box key={item.id}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, py: 2 }}>

                  {/* Imagen */}
                  <Avatar src={item.image} variant="rounded" sx={{ width: 65, height: 65 }} />

                  {/* Nombre, categoría y precio */}
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{
                      fontFamily: "'Oswald', sans-serif", fontWeight: 600,
                      color: C.dark, fontSize: "0.95rem",
                    }}>
                      {item.name}
                    </Typography>
                    <Chip
                      label={item.category}
                      size="small"
                      sx={{ bgcolor: C.greenLight, color: C.greenDark, fontSize: "0.68rem", my: 0.5 }}
                    />
                    <Typography sx={{
                      fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                      color: C.greenDark, fontSize: "1rem",
                    }}>
                      {item.price}
                    </Typography>
                  </Box>

                  {/* Botón comprar */}
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<ShoppingCartIcon sx={{ fontSize: "14px !important" }} />}
                    onClick={() => agregarAlCarrito(item)}
                    sx={{
                      bgcolor: C.greenDark, borderRadius: "20px",
                      fontFamily: "'Oswald', sans-serif", fontSize: "0.72rem",
                      letterSpacing: 0.5, px: 1.5,
                      "&:hover": { bgcolor: C.green },
                    }}
                  >
                    Comprar
                  </Button>

                  {/* Eliminar */}
                  <IconButton onClick={() => eliminar(item.id)} sx={{ color: "#E53935" }}>
                    <DeleteOutlineIcon />
                  </IconButton>
                </Box>
                {i < favoritos.length - 1 && <Divider />}
              </Box>
            ))}

            <Divider sx={{ mt: 1, mb: 2 }} />
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/Articles")}
              sx={{ color: C.blue, fontFamily: "'Oswald', sans-serif" }}
            >
              Seguir comprando
            </Button>
          </Box>
        )}
      </Container>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap');
      `}</style>
    </Box>
  );
};

