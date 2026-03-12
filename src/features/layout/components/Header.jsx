import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Button, AppBar, Toolbar, Box, Typography, IconButton,
  Drawer, List, ListItem, ListItemIcon, ListItemText,
  Divider, useScrollTrigger, Slide
} from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import HomeIcon from '@mui/icons-material/Home';
import ArticleIcon from '@mui/icons-material/Article';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import FavoriteIcon from '@mui/icons-material/Favorite';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

// ─── Paleta ──────────────────────────────────────────────────────────────────
const C = {
  green: '#4CAF82',
  greenLight: '#A5D6B7',
  greenDark: '#2E7D5A',
  blue: '#1565C0',
  white: '#FFFFFF',
  dark: '#0F1E16',
};

// ─── Links de navegación ─────────────────────────────────────────────────────
const navLinks = [
  { label: 'Inicio', to: '/', icon: <HomeIcon /> },
  { label: 'Artículos', to: '/articles', icon: <ArticleIcon /> },
  { label: 'Ofertas', to: '/offers', icon: <LocalOfferIcon /> },
  { label: 'Mi Cuenta', to: '/Myaccount', icon: <AccountCircleIcon /> },
  { label: 'Mi Carrito', to: '/Mybuys', icon: <ShoppingBagIcon /> },
  { label: 'Favoritos', to: '/Myfavorities', icon: <FavoriteIcon /> },
];

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();
  return <Slide appear={false} direction="down" in={!trigger}>{children}</Slide>;
}

export const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <HideOnScroll>
        <AppBar
          position="fixed"
          elevation={0}
          sx={{
            background: `linear-gradient(90deg, ${C.greenDark} 0%, ${C.blue} 100%)`,
            borderBottom: `3px solid ${C.green}`,
          }}
        >
          {/* Barra de noticias */}
          <Box sx={{
            bgcolor: C.dark, py: 0.4, px: { xs: 2, md: 4 },
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <Typography sx={{ color: C.green, fontFamily: "'Oswald', sans-serif", fontSize: '0.7rem', letterSpacing: 2 }}>
              🔴 EN VIVO: Real Madrid 2 – 1 Barcelona &nbsp;|&nbsp; Lakers 108 – 102 Warriors
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem' }}>
              Martes, 10 Mar 2026
            </Typography>
          </Box>

          <Toolbar sx={{ px: { xs: 2, md: 4 }, minHeight: '60px !important' }}>

            {/* Logo */}
            <Box component={NavLink} to="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', mr: 3 }}>
              <Box sx={{
                bgcolor: C.green, borderRadius: '50%',
                width: 36, height: 36,
                display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1,
              }}>
                <EmojiEventsIcon sx={{ color: C.white, fontSize: 20 }} />
              </Box>
              <Box>
                <Typography sx={{
                  fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                  fontSize: '1.2rem', color: C.white, lineHeight: 1, letterSpacing: 1,
                }}>
                  SPORT<span style={{ color: C.greenLight }}>SHOP</span>
                </Typography>
                <Typography sx={{ fontSize: '0.5rem', color: C.greenLight, letterSpacing: 3, fontFamily: 'monospace' }}>
                  SISTEMA CARRITO
                </Typography>
              </Box>
            </Box>

            {/* Links desktop */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5, ml: 'auto' }}>
              {navLinks.map((link) => (
                <Button
                  key={link.to}
                  color="inherit"
                  component={NavLink}
                  to={link.to}
                  startIcon={React.cloneElement(link.icon, { sx: { fontSize: '18px !important' } })}
                  sx={{
                    color: 'rgba(255,255,255,0.85)',
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 400, fontSize: '0.78rem',
                    letterSpacing: 1, px: 1.5, py: 0.8,
                    borderRadius: '20px', textTransform: 'uppercase',
                    transition: 'all 0.2s',
                    '&.active': { bgcolor: 'rgba(255,255,255,0.18)', color: C.greenLight, fontWeight: 700 },
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.12)', color: C.white },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>

            {/* Hamburguesa mobile */}
            <IconButton
              edge="end"
              sx={{ display: { xs: 'flex', md: 'none' }, color: C.white, ml: 'auto' }}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      {/* Espaciador */}
      <Box sx={{ height: { xs: 84, md: 88 } }} />

      {/* Drawer mobile */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 260, bgcolor: C.dark, color: C.white } }}
      >
        <Box sx={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          px: 2, py: 2, borderBottom: `2px solid ${C.green}`,
        }}>
          <Typography sx={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.1rem', color: C.green }}>
            SPORT<span style={{ color: C.white }}>SHOP</span>
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: C.white }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ pt: 1 }}>
          {navLinks.map((link, i) => (
            <React.Fragment key={link.to}>
              <ListItem
                component={NavLink}
                to={link.to}
                onClick={() => setDrawerOpen(false)}
                sx={{
                  color: 'rgba(255,255,255,0.75)', textDecoration: 'none',
                  py: 1.5, px: 2, borderRadius: 1, mx: 1, mb: 0.5,
                  transition: 'all 0.2s',
                  '&.active': { bgcolor: C.greenDark, color: C.white },
                  '&:hover': { bgcolor: 'rgba(76,175,130,0.15)', color: C.white },
                }}
              >
                <ListItemIcon sx={{ color: C.green, minWidth: 36 }}>{link.icon}</ListItemIcon>
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{ fontFamily: "'Oswald', sans-serif", fontSize: '0.95rem', letterSpacing: 1 }}
                />
              </ListItem>
              {i === 2 && <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 1 }} />}
            </React.Fragment>
          ))}
        </List>
      </Drawer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap');
      `}</style>
    </>
  );
};
