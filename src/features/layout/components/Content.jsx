import React from "react";
import {
  Box, Typography, Container, Grid, Card, CardMedia,
  CardContent, Chip, Button, Avatar, Divider,
} from "@mui/material";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import SportsTennisIcon from "@mui/icons-material/SportsTennis";
import PoolIcon from "@mui/icons-material/Pool";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// ─── Paleta ───────────────────────────────────────────────────────────────────
const C = {
  green: "#4CAF82",
  greenLight: "#E8F5EE",
  greenDark: "#2E7D5A",
  blue: "#1565C0",
  blueLight: "#E3F0FF",
  white: "#FFFFFF",
  dark: "#1A2E22",
  gray: "#F5F7F5",
  textMuted: "#6B7C72",
};

// ✅ Iconos fuera del array para no recrearlos en cada render
const deporteIcons = {
  "Fútbol": <SportsSoccerIcon />,
  "Baloncesto": <SportsBasketballIcon />,
  "Tenis": <SportsTennisIcon />,
  "Natación": <PoolIcon />,
};

// ─── Datos ────────────────────────────────────────────────────────────────────
const deportesDestacados = [
  {
    label: "Fútbol",
    color: C.greenDark, bg: C.greenLight,
    img: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=75",
    desc: "Resultados, standings y noticias de las mejores ligas del mundo.",
  },
  {
    label: "Baloncesto",
    color: C.blue, bg: C.blueLight,
    img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=75",
    desc: "NBA, Euroliga y todas las estadísticas en tiempo real.",
  },
  {
    label: "Tenis",
    color: "#C0762A", bg: "#FFF3E0",
    img: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600&q=75",
    desc: "Grand Slams, rankings ATP/WTA y análisis de partidos.",
  },
  {
    label: "Natación",
    color: "#0277BD", bg: "#E1F5FE",
    img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=75",
    desc: "Competencias olímpicas, récords mundiales y técnicas.",
  },
];

const noticias = [
  {
    categoria: "Fútbol",
    titulo: "El Clásico: Real Madrid remonta en los últimos minutos",
    tiempo: "Hace 2 horas",
    img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=75",
    color: C.greenDark,
  },
  {
    categoria: "Baloncesto",
    titulo: "LeBron James anota 40 puntos en victoria de los Lakers",
    tiempo: "Hace 4 horas",
    img: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=400&q=75",
    color: C.blue,
  },
  {
    categoria: "Tenis",
    titulo: "Alcaraz avanza a semifinales del Abierto de Australia",
    tiempo: "Hace 6 horas",
    img: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&q=75",
    color: "#C0762A",
  },
  {
    categoria: "Voleibol",
    titulo: "Brasil derrota a Italia en el Mundial de Voleibol con épica remontada",
    tiempo: "Hace 1 hora",
    img: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&q=75",
    color: "#7B1FA2",
  },
];

const marcadores = [
  { local: "Real Madrid", visitante: "Barcelona", marcador: "2 - 1", deporte: "⚽", vivo: true },
  { local: "Lakers", visitante: "Warriors", marcador: "108 - 102", deporte: "🏀", vivo: true },
  { local: "Brasil", visitante: "Italia", marcador: "3 - 1", deporte: "🏐", vivo: true },
];

// ─── Componente ───────────────────────────────────────────────────────────────
const Content = () => {
  return (
    // ✅ Quitado fontFamily del Box raíz — ya viene de index.html
    <Box sx={{ bgcolor: C.gray, minHeight: "100vh" }}>

      {/* ── HERO ── */}
      <Box sx={{
        height: { xs: 320, md: 500 },
        background: `linear-gradient(135deg, ${C.greenDark} 0%, ${C.green} 50%, ${C.blue} 100%)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
      }}>
        <Box sx={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", border: "60px solid rgba(255,255,255,0.05)", top: -100, right: -80 }} />
        <Box sx={{ position: "absolute", width: 250, height: 250, borderRadius: "50%", border: "40px solid rgba(255,255,255,0.07)", bottom: -60, left: -40 }} />

        <Box sx={{ textAlign: "center", zIndex: 1, px: 2 }}>
          <Chip
            icon={<WhatshotIcon sx={{ color: `${C.green} !important` }} />}
            label="TU PORTAL DEPORTIVO #1"
            sx={{
              bgcolor: "rgba(255,255,255,0.15)", color: C.white,
              fontFamily: "'Oswald', sans-serif", letterSpacing: 2,
              fontSize: "0.7rem", mb: 2, border: "1px solid rgba(255,255,255,0.3)",
            }}
          />
          {/* ✅ h1 para SEO — título principal de la página */}
          <Typography component="h1" variant="h2" sx={{
            fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: C.white,
            fontSize: { xs: "2.2rem", md: "3.5rem" }, lineHeight: 1.1,
            textShadow: "0 4px 20px rgba(0,0,0,0.3)",
          }}>
            VIVE EL DEPORTE
            <br />
            <span style={{ color: "#A5D6B7" }}>SIN LÍMITES</span>
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.8)", mt: 2, fontSize: "1rem", maxWidth: 480, mx: "auto" }}>
            Noticias, resultados y análisis de fútbol, baloncesto, tenis, voleibol y mucho más.
          </Typography>
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            aria-label="Explorar SportHub"
            sx={{
              mt: 3, bgcolor: C.white, color: C.greenDark,
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              letterSpacing: 1, px: 4, py: 1.2, borderRadius: "30px",
              "&:hover": { bgcolor: C.greenLight, transform: "translateY(-2px)" },
              transition: "all 0.2s",
            }}
          >
            EXPLORAR AHORA
          </Button>
          <Button
            variant="outlined"
            href="https://github.com/emilypat25-cripto"
            target="_blank"
            rel="noopener noreferrer"
            startIcon={
              <img
                src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
                alt="GitHub"
                width={20}
                height={20}
                style={{ filter: "invert(1)" }}
              />
            }
            sx={{
              mt: 2,
              color: C.white,
              borderColor: "rgba(255,255,255,0.6)",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              letterSpacing: 1,
              px: 4, py: 1.2,
              borderRadius: "30px",
              "&:hover": {
                borderColor: C.white,
                bgcolor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            VER EN GITHUB
          </Button>
        </Box>
      </Box>

      {/* ── MARCADORES EN VIVO ── */}
      <Box sx={{ bgcolor: C.dark, py: 1.5 }}>
        <Container>
          <Box sx={{ display: "flex", gap: 3, alignItems: "center", overflowX: "auto", pb: 0.5 }}>
            <Typography sx={{
              color: C.green, fontFamily: "'Oswald', sans-serif",
              letterSpacing: 2, fontSize: "0.75rem", fontWeight: 700, whiteSpace: "nowrap",
            }}>
              🔴 EN VIVO
            </Typography>
            {marcadores.map((m, i) => (
              <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1, whiteSpace: "nowrap" }}>
                {/* ✅ aria-hidden en emojis decorativos */}
                <Typography sx={{ fontSize: "1rem" }} aria-hidden="true">{m.deporte}</Typography>
                <Typography sx={{ color: C.white, fontSize: "0.8rem", fontFamily: "'Oswald', sans-serif" }}>
                  {m.local}
                </Typography>
                <Chip
                  label={m.marcador}
                  size="small"
                  sx={{
                    bgcolor: m.vivo ? C.green : "rgba(255,255,255,0.1)",
                    color: C.white, fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700, fontSize: "0.75rem", height: 22,
                  }}
                />
                <Typography sx={{ color: C.white, fontSize: "0.8rem", fontFamily: "'Oswald', sans-serif" }}>
                  {m.visitante}
                </Typography>
                {i < marcadores.length - 1 && (
                  <Divider orientation="vertical" flexItem sx={{ bgcolor: "rgba(255,255,255,0.15)", mx: 1 }} />
                )}
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── DEPORTES DESTACADOS ── */}
      <Container sx={{ py: 7 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <EmojiEventsIcon sx={{ color: C.green, mr: 1 }} aria-hidden="true" />
          <Typography variant="overline" sx={{ color: C.textMuted, letterSpacing: 3, fontFamily: "'Oswald', sans-serif" }}>
            NUESTROS DEPORTES
          </Typography>
        </Box>
        <Typography variant="h4" sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: C.dark, mb: 4 }}>
          Todo el deporte en un solo lugar
        </Typography>

        {/* ✅ Grid sintaxis MUI v6 */}
        <Grid container spacing={3}>
          {deportesDestacados.map((dep, i) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
              <Card
                sx={{
                  borderRadius: 3, overflow: "hidden", cursor: "pointer",
                  transition: "all 0.3s", border: "2px solid transparent",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                    borderColor: dep.color,
                  },
                }}
                elevation={2}
              >
                {/* ✅ loading="lazy" + q=75 en imágenes */}
                <CardMedia
                  component="img"
                  height="160"
                  image={dep.img}
                  alt={`Deporte: ${dep.label}`}
                  loading="lazy"
                />
                <CardContent sx={{ bgcolor: dep.bg }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                    <Avatar sx={{ bgcolor: dep.color, width: 32, height: 32 }} aria-hidden="true">
                      {/* ✅ Icono desde objeto deporteIcons */}
                      {React.cloneElement(deporteIcons[dep.label], { sx: { fontSize: 18, color: "white" } })}
                    </Avatar>
                    <Typography sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: dep.color, fontSize: "1.1rem" }}>
                      {dep.label}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: C.textMuted, fontSize: "0.82rem" }}>
                    {dep.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ── ÚLTIMAS NOTICIAS ── */}
      <Box sx={{ bgcolor: C.white, py: 7 }}>
        <Container>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4 }}>
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
                <TrendingUpIcon sx={{ color: C.blue, mr: 1, fontSize: 20 }} aria-hidden="true" />
                <Typography variant="overline" sx={{ color: C.textMuted, letterSpacing: 3, fontFamily: "'Oswald', sans-serif" }}>
                  LO MÁS RECIENTE
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: C.dark }}>
                Últimas Noticias
              </Typography>
            </Box>
            <Button
              endIcon={<ArrowForwardIcon />}
              aria-label="Ver todas las noticias"
              sx={{ color: C.blue, fontFamily: "'Oswald', sans-serif", fontWeight: 600, display: { xs: "none", sm: "flex" } }}
            >
              Ver todas
            </Button>
          </Box>

          {/* ✅ Grid sintaxis MUI v6 */}
          <Grid container spacing={3}>
            {noticias.map((n, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                <Card
                  sx={{
                    borderRadius: 3, overflow: "hidden", cursor: "pointer",
                    transition: "all 0.3s",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" },
                  }}
                  elevation={1}
                >
                  <Box sx={{ position: "relative" }}>
                    {/* ✅ lazy loading en noticias */}
                    <CardMedia
                      component="img"
                      height="180"
                      image={n.img}
                      alt={n.titulo}
                      loading="lazy"
                    />
                    <Chip
                      label={n.categoria}
                      size="small"
                      sx={{
                        position: "absolute", top: 12, left: 12,
                        bgcolor: n.color, color: C.white,
                        fontFamily: "'Oswald', sans-serif", fontWeight: 700, letterSpacing: 1,
                      }}
                    />
                  </Box>
                  <CardContent>
                    <Typography variant="body2" sx={{ color: C.textMuted, fontSize: "0.75rem", mb: 1 }}>
                      🕐 {n.tiempo}
                    </Typography>
                    <Typography sx={{
                      fontFamily: "'Oswald', sans-serif", fontWeight: 600,
                      color: C.dark, fontSize: "1rem", lineHeight: 1.4,
                    }}>
                      {n.titulo}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── BANNER CTA ── */}
      <Box sx={{
        background: `linear-gradient(135deg, ${C.blue} 0%, ${C.greenDark} 100%)`,
        py: 7, textAlign: "center",
      }}>
        <Container>
          <Typography variant="h4" sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: C.white, mb: 1 }}>
            ¿No quieres perderte nada?
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.75)", mb: 3, fontSize: "1rem" }}>
            Suscríbete y recibe alertas de resultados, noticias y ofertas exclusivas.
          </Typography>
          <Button
            variant="contained"
            size="large"
            aria-label="Suscribirse gratis a SportHub"
            sx={{
              bgcolor: C.white, color: C.greenDark,
              fontFamily: "'Oswald', sans-serif", fontWeight: 700,
              letterSpacing: 2, px: 5, py: 1.5, borderRadius: "30px",
              "&:hover": { bgcolor: C.greenLight },
            }}
          >
            SUSCRIBIRME GRATIS
          </Button>
        </Container>
      </Box>

      {/* ✅ Quitado el <style> con @import — la fuente ya está en index.html */}

    </Box>
  );
};

export default Content;
