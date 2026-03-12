import React, { useState } from "react";
import {
  Container, Typography, Grid, Card, CardContent,
  CardMedia, CardActions, Button, Chip, Box,
  Snackbar, Alert, IconButton
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import SportsTennisIcon from "@mui/icons-material/SportsTennis";
import PoolIcon from "@mui/icons-material/Pool";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";

// ─── Paleta ───────────────────────────────────────────────────────────────────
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

// ✅ Iconos fuera del array para no recrearlos en cada render
const categoryIcons = {
  "Fútbol": <SportsSoccerIcon fontSize="small" />,
  "Baloncesto": <SportsBasketballIcon fontSize="small" />,
  "Tenis": <SportsTennisIcon fontSize="small" />,
  "Natación": <PoolIcon fontSize="small" />,
  "Atletismo": <DirectionsRunIcon fontSize="small" />,
  "Gym": <FitnessCenterIcon fontSize="small" />,
};

// ✅ Calidad de imagen reducida a q=75 para cargar más rápido
const products = [
  {
    id: 1, name: "Balón de Fútbol Pro", category: "Fútbol",
    price: "$ 159.900", stock: "En stock", stockColor: "success",
    image: "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=400&q=75",
    desc: "Balón oficial de competencia, cuero sintético de alta durabilidad.",
  },
  {
    id: 2, name: "Camiseta Deportiva", category: "Fútbol",
    price: "$ 89.900", stock: "Pocas unidades", stockColor: "warning",
    image: "https://images.unsplash.com/photo-1580087256394-dc596e1c8f4f?w=400&q=75",
    desc: "Camiseta transpirable de alto rendimiento para partidos y entrenamientos.",
  },
  {
    id: 3, name: "Balón de Baloncesto", category: "Baloncesto",
    price: "$ 129.000", stock: "En stock", stockColor: "success",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=75",
    desc: "Balón NBA replica, grip antideslizante para cancha y exterior.",
  },
  {
    id: 4, name: "Zapatillas Running", category: "Atletismo",
    price: "$ 399.000", stock: "Pocas unidades", stockColor: "warning",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=75",
    desc: "Zapatillas ultralivianas con amortiguación reactiva para largas distancias.",
  },
  {
    id: 5, name: "Raqueta de Tenis", category: "Tenis",
    price: "$ 320.000", stock: "En stock", stockColor: "success",
    image: "https://images.unsplash.com/photo-1617083934551-ac1f42b57d02?w=400&q=75",
    desc: "Raqueta de grafito liviana, ideal para jugadores intermedios y avanzados.",
  },
  {
    id: 6, name: "Gafas de Natación", category: "Natación",
    price: "$ 49.900", stock: "En stock", stockColor: "success",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&q=75",
    desc: "Gafas antivaho con protección UV, ajuste ergonómico para competencia.",
  },
  {
    id: 7, name: "Mancuernas 10kg", category: "Gym",
    price: "$ 210.000", stock: "Pocas unidades", stockColor: "warning",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=75",
    desc: "Par de mancuernas recubiertas en goma, agarre antideslizante.",
  },
  {
    id: 8, name: "Guayos de Fútbol", category: "Fútbol",
    price: "$ 259.000", stock: "En stock", stockColor: "success",
    image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=400&q=75",
    desc: "Guayos de campo con tacos de TPU, suela ligera y ajuste preciso.",
  },
];

// ─── Componente ───────────────────────────────────────────────────────────────
const Articles = () => {
  const navigate = useNavigate();
  const [favoritos, setFavoritos] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, msg: "", severity: "success" });

  const handleComprar = (product) => {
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

  const handleFavorito = (product) => {
    const favActuales = JSON.parse(localStorage.getItem("misFavoritos") || "[]");
    const existe = favActuales.find((p) => p.id === product.id);
    if (existe) {
      localStorage.setItem("misFavoritos", JSON.stringify(favActuales.filter((p) => p.id !== product.id)));
      setFavoritos((prev) => prev.filter((f) => f !== product.id));
    } else {
      localStorage.setItem("misFavoritos", JSON.stringify([...favActuales, product]));
      setFavoritos((prev) => [...prev, product.id]);
      navigate("/Myfavorities");
    }
  };

  return (
    <Box sx={{ bgcolor: C.gray, minHeight: "100vh", pb: 6 }}>

      {/* Banner superior */}
      <Box sx={{
        background: `linear-gradient(135deg, ${C.greenDark} 0%, ${C.blue} 100%)`,
        py: 5, px: 2, textAlign: "center",
      }}>
        <Typography sx={{
          fontFamily: "'Oswald', sans-serif", fontWeight: 700,
          fontSize: { xs: "1.8rem", md: "2.5rem" }, color: C.white, letterSpacing: 2,
        }}>
          TIENDA DEPORTIVA
        </Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.75)", mt: 1, fontSize: "0.95rem" }}>
          Equipamiento profesional para todos los deportes
        </Typography>
      </Box>

      <Container sx={{ py: 4 }}>

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
          <Typography sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "1.3rem", color: C.dark }}>
            Artículos
          </Typography>
          <Typography variant="body2" sx={{ color: C.textMuted }}>
            {products.length} productos disponibles
          </Typography>
        </Box>

        {/* ✅ Grid con sintaxis MUI v6 */}
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={product.id}>
              <Card
                sx={{
                  height: "100%", display: "flex", flexDirection: "column",
                  borderRadius: 3, overflow: "hidden",
                  border: "2px solid transparent",
                  transition: "all 0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
                    borderColor: C.green,
                  },
                }}
                elevation={2}
              >
                <Box sx={{ position: "relative" }}>
                  {/* ✅ loading="lazy" para cargar imágenes solo cuando son visibles */}
                  <CardMedia
                    component="img"
                    height="180"
                    image={product.image}
                    alt={product.name}
                    loading="lazy"
                    sx={{ objectFit: "cover" }}
                  />
                  <Chip
                    icon={React.cloneElement(categoryIcons[product.category], { style: { color: "white" } })}
                    label={product.category}
                    size="small"
                    sx={{
                      position: "absolute", top: 10, left: 10,
                      bgcolor: C.greenDark, color: C.white,
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: "0.68rem", letterSpacing: 0.5,
                    }}
                  />
                  {/* ✅ aria-label para accesibilidad */}
                  <IconButton
                    size="small"
                    onClick={() => handleFavorito(product)}
                    aria-label={`Agregar ${product.name} a favoritos`}
                    sx={{
                      position: "absolute", top: 8, right: 8,
                      bgcolor: "rgba(255,255,255,0.9)",
                      "&:hover": { bgcolor: C.white },
                    }}
                  >
                    {favoritos.includes(product.id)
                      ? <FavoriteIcon sx={{ color: "#E53935", fontSize: 18 }} />
                      : <FavoriteBorderIcon sx={{ color: C.textMuted, fontSize: 18 }} />
                    }
                  </IconButton>
                </Box>

                <CardContent sx={{ flexGrow: 1, pt: 2 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 0.5 }}>
                    <Typography sx={{
                      fontFamily: "'Oswald', sans-serif", fontWeight: 600,
                      fontSize: "1rem", color: C.dark, lineHeight: 1.3, flex: 1, mr: 1,
                    }}>
                      {product.name}
                    </Typography>
                    <Chip label={product.stock} color={product.stockColor} size="small" sx={{ fontSize: "0.65rem", height: 20 }} />
                  </Box>
                  <Typography variant="body2" sx={{ color: C.textMuted, fontSize: "0.8rem", mb: 1.5 }}>
                    {product.desc}
                  </Typography>
                  <Typography sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "1.2rem", color: C.greenDark }}>
                    {product.price}
                  </Typography>
                </CardContent>

                <CardActions sx={{ px: 2, pb: 2, gap: 1 }}>
                  <Button
                    variant="contained" startIcon={<ShoppingCartIcon />}
                    size="small" fullWidth
                    onClick={() => handleComprar(product)}
                    aria-label={`Comprar ${product.name}`}
                    sx={{ bgcolor: C.greenDark, fontFamily: "'Oswald', sans-serif", letterSpacing: 1, borderRadius: "20px", "&:hover": { bgcolor: C.green } }}
                  >
                    Comprar
                  </Button>
                  <Button
                    variant="outlined" size="small"
                    onClick={() => handleFavorito(product)}
                    aria-label={`Favorito ${product.name}`}
                    sx={{
                      borderColor: favoritos.includes(product.id) ? "#E53935" : C.textMuted,
                      color: favoritos.includes(product.id) ? "#E53935" : C.textMuted,
                      minWidth: 40, px: 1, borderRadius: "20px",
                      "&:hover": { borderColor: "#E53935", color: "#E53935" },
                    }}
                  >
                    <FavoriteIcon fontSize="small" />
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={2500}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert severity={snackbar.severity} sx={{ fontFamily: "'Oswald', sans-serif" }}>
          {snackbar.msg}
        </Alert>
      </Snackbar>

    </Box>
  );
};

export default Articles;
