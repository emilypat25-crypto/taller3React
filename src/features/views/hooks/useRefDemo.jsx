import { useRef } from "react";
import { Box, Typography, Button, TextField } from "@mui/material";

// useRef: accede directamente a un elemento del DOM sin causar re-render

const UseRefDemo = () => {
  const inputRef = useRef(null);

  const enfocar = () => {
    inputRef.current.focus(); // accede directamente al input
  };

  const limpiar = () => {
    inputRef.current.value = "";
    inputRef.current.focus();
  };

  return (
    <Box sx={{ p: 4, textAlign: "center" }}>
      <Typography variant="h5" gutterBottom>📌 useRef</Typography>
      <Typography gutterBottom>Nombre del jugador</Typography>
      <TextField
        inputRef={inputRef}
        placeholder="Ej: Falcao García"
        size="small"
        sx={{ mb: 2, display: "block", mx: "auto", width: 250 }}
      />
      <Button variant="contained" onClick={enfocar} sx={{ mr: 1 }}>
        Enfocar input
      </Button>
      <Button variant="outlined" onClick={limpiar}>
        Limpiar
      </Button>
    </Box>
  );
};

export default UseRefDemo;
