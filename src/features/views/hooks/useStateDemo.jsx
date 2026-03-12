import { useState } from "react";
import { Box, Typography, Button } from "@mui/material";

// useState: guarda un valor y actualiza la pantalla cuando cambia

const UseStateDemo = () => {
  const [goles, setGoles] = useState(0);

  return (
    <Box sx={{ p: 4, textAlign: "center" }}>
      <Typography variant="h5" gutterBottom>⚽ useState</Typography>
      <Typography variant="h3" color="primary" gutterBottom>{goles}</Typography>
      <Typography gutterBottom>Goles marcados</Typography>
      <Button variant="contained" onClick={() => setGoles(goles + 1)} sx={{ mr: 1 }}>
        + Gol
      </Button>
      <Button variant="outlined" onClick={() => setGoles(0)}>
        Reiniciar
      </Button>
    </Box>
  );
};

export default UseStateDemo;
