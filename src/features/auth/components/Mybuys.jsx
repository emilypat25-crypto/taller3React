import React, { useState, useEffect } from "react";
import {
  Box, Container, Typography, Grid, Card, CardMedia,
  CardContent, CardActions, Button, Chip, Avatar,
  Divider, IconButton
} from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useNavigate } from "react-router-dom";

//  Paleta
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

export const Mybuys = () => {
  const navigate = useNavigate();
  const [compras, setCompras] = useState([]);
  const [pedidoRealizado, setPedidoRealizado] = useState(false);

  // Leer del localStorage al cargar
  useEffect(() => {
    const guardadas = JSON.parse(localStorage.getItem("misCompras") || "[]");
    setCompras(guardadas);
  }, []);

  // Guardar cambios en localStorage
  const guardar = (nuevasCompras) => {
    setCompras(nuevasCompras);
    localStorage.setItem("misCompras", JSON.stringify(nuevasCompras));
  };

  // Aumentar cantidad
  const aumentar = (id) => {
    const actualizadas = compras.map((p) =>
      p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p
    );
    guardar(actualizadas);
  };

  // Disminuir cantidad
  const disminuir = (id) => {
    const actualizadas = compras
      .map((p) => p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p)
      .filter((p) => p.cantidad > 0);
    guardar(actualizadas);
  };

  // Eliminar producto
  const eliminar = (id) => {
    guardar(compras.filter((p) => p.id !== id));
  };

  // Vaciar carrito
  const vaciar = () => {
    guardar([]);
    localStorage.removeItem("misCompras");
  };

  // Total
  const total = compras.reduce((acc, p) => {
    const num = parseInt(p.price.replace(/\D/g, ""), 10);
    return acc + num * p.cantidad;
  }, 0);

  const totalItems = compras.reduce((acc, p) => acc + p.cantidad, 0);

  // Confirmar pedido
  const confirmarPedido = () => {
    vaciar();
    setPedidoRealizado(true);
  };

  return (
    <Box sx={{ bgcolor: C.gray, minHeight: "100vh", pb: 6 }}>

      {/* ── Banner ── */}
      <Box sx={{
        background: `linear-gradient(135deg, ${C.greenDark} 0%, ${C.blue} 100%)`,
        py: 4, px: 2,
      }}>
        <Container>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <ShoppingBagIcon sx={{ color: C.white, fontSize: 32 }} />
            <Box>
              <Typography sx={{
                fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                fontSize: { xs: "1.5rem", md: "2rem" },
                color: C.white, letterSpacing: 2,
              }}>
                MI CARRITO
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem" }}>
                {totalItems > 0 ? `${totalItems} producto(s) en tu carrito` : "Tu carrito está vacío"}
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container sx={{ py: 4 }}>

        {/* ── Pedido confirmado ── */}
        {pedidoRealizado && (
          <Box sx={{
            textAlign: "center", py: 8,
            bgcolor: C.white, borderRadius: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}>
            <CheckCircleIcon sx={{ fontSize: 70, color: C.green, mb: 2 }} />
            <Typography sx={{
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              fontSize: "1.8rem", color: C.dark, mb: 1,
            }}>
              ¡Pedido realizado!
            </Typography>
            <Typography sx={{ color: C.textMuted, mb: 3 }}>
              Tu pedido ha sido confirmado exitosamente.
            </Typography>
            <Button
              variant="contained"
              onClick={() => { setPedidoRealizado(false); navigate("/Articles"); }}
              sx={{
                bgcolor: C.greenDark, fontFamily: "'Oswald', sans-serif",
                letterSpacing: 2, borderRadius: "25px", px: 4,
                "&:hover": { bgcolor: C.green },
              }}
            >
              SEGUIR COMPRANDO
            </Button>
          </Box>
        )}

        {/* ── Carrito vacío ── */}
        {!pedidoRealizado && compras.length === 0 && (
          <Box sx={{
            textAlign: "center", py: 8,
            bgcolor: C.white, borderRadius: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}>
            <ShoppingBagIcon sx={{ fontSize: 70, color: "#ccc", mb: 2 }} />
            <Typography sx={{
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              fontSize: "1.4rem", color: C.dark, mb: 1,
            }}>
              No tienes productos aún
            </Typography>
            <Typography sx={{ color: C.textMuted, mb: 3 }}>
              Agrega productos desde la tienda deportiva
            </Typography>
            <Button
              variant="contained"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/Articles")}
              sx={{
                bgcolor: C.greenDark, fontFamily: "'Oswald', sans-serif",
                letterSpacing: 2, borderRadius: "25px", px: 4,
                "&:hover": { bgcolor: C.green },
              }}
            >
              IR A ARTÍCULOS
            </Button>
          </Box>
        )}

        {/* ── Lista de productos ── */}
        {!pedidoRealizado && compras.length > 0 && (
          <Grid container spacing={3}>

            {/* Productos */}
            <Grid item xs={12} md={8}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: C.dark, fontSize: "1.1rem" }}>
                  Productos ({totalItems})
                </Typography>
                <Button
                  size="small"
                  color="error"
                  onClick={vaciar}
                  sx={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.75rem" }}
                >
                  Vaciar carrito
                </Button>
              </Box>

              {compras.map((item) => (
                <Card key={item.id} sx={{
                  display: "flex", alignItems: "center",
                  mb: 2, p: 2, borderRadius: 3,
                  border: "2px solid transparent",
                  transition: "all 0.2s",
                  "&:hover": { borderColor: C.green, boxShadow: "0 4px 15px rgba(0,0,0,0.08)" },
                }} elevation={1}>
                  <Avatar
                    src={item.image}
                    variant="rounded"
                    sx={{ width: 70, height: 70, mr: 2 }}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{
                      fontFamily: "'Oswald', sans-serif", fontWeight: 600,
                      fontSize: "1rem", color: C.dark,
                    }}>
                      {item.name}
                    </Typography>
                    <Chip
                      label={item.category}
                      size="small"
                      sx={{ bgcolor: C.greenLight, color: C.greenDark, fontSize: "0.7rem", mt: 0.5 }}
                    />
                    <Typography sx={{
                      fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                      fontSize: "1.1rem", color: C.greenDark, mt: 0.5,
                    }}>
                      {item.price}
                    </Typography>
                  </Box>

                  {/* Controles cantidad */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mr: 2 }}>
                    <IconButton size="small" onClick={() => disminuir(item.id)}
                      sx={{ bgcolor: C.gray, width: 28, height: 28 }}>
                      <RemoveIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                    <Typography sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, minWidth: 20, textAlign: "center" }}>
                      {item.cantidad}
                    </Typography>
                    <IconButton size="small" onClick={() => aumentar(item.id)}
                      sx={{ bgcolor: C.greenLight, width: 28, height: 28 }}>
                      <AddIcon sx={{ fontSize: 16, color: C.greenDark }} />
                    </IconButton>
                  </Box>

                  <IconButton onClick={() => eliminar(item.id)} sx={{ color: "#E53935" }}>
                    <DeleteOutlineIcon />
                  </IconButton>
                </Card>
              ))}

              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/Articles")}
                sx={{ color: C.blue, fontFamily: "'Oswald', sans-serif", mt: 1 }}
              >
                Seguir comprando
              </Button>
            </Grid>

            {/* Resumen */}
            <Grid item xs={12} md={4}>
              <Card sx={{ borderRadius: 3, p: 3 }} elevation={2}>
                <Typography sx={{
                  fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                  fontSize: "1.1rem", color: C.dark, mb: 2,
                }}>
                  RESUMEN DEL PEDIDO
                </Typography>

                {compras.map((item) => (
                  <Box key={item.id} sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <Typography sx={{ fontSize: "0.85rem", color: C.textMuted }}>
                      {item.name} x{item.cantidad}
                    </Typography>
                    <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, color: C.dark }}>
                      $ {(parseInt(item.price.replace(/\D/g, ""), 10) * item.cantidad).toLocaleString("es-CO")}
                    </Typography>
                  </Box>
                ))}

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                  <Typography sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "1rem", color: C.dark }}>
                    TOTAL
                  </Typography>
                  <Typography sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: C.greenDark }}>
                    $ {total.toLocaleString("es-CO")}
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={confirmarPedido}
                  sx={{
                    bgcolor: C.greenDark,
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700, letterSpacing: 2,
                    borderRadius: "25px", py: 1.3,
                    "&:hover": { bgcolor: C.green },
                  }}
                >
                  CONFIRMAR PEDIDO
                </Button>
              </Card>
            </Grid>
          </Grid>
        )}
      </Container>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap');
      `}</style>
    </Box>
  );
};
