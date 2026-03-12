import { useState, useCallback } from "react";
import { Box, Typography, Button } from "@mui/material";

// useCallback: memoriza una función para que no se recree en cada render

const UseCallbackDemo = () => {
    const [goles, setGoles] = useState(0);
    const [contador, setContador] = useState(0);

    // Esta función no se recrea aunque el componente se re-renderice
    const agregarGol = useCallback(() => {
        setGoles((g) => g + 1);
    }, []); // [] = nunca se recrea

    return (
        <Box sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h5" gutterBottom>📎 useCallback</Typography>
            <Typography variant="h6" gutterBottom>⚽ Goles: {goles}</Typography>
            <Typography gutterBottom color="text.secondary">
                Re-renders del componente: {contador}
            </Typography>
            <Button variant="contained" onClick={agregarGol} sx={{ mr: 1 }}>
                + Gol (useCallback)
            </Button>
            <Button variant="outlined" onClick={() => setContador(contador + 1)}>
                Forzar re-render
            </Button>
            <Typography variant="body2" sx={{ mt: 2, color: "gray" }}>
                agregarGol no se recrea aunque el componente se re-renderice
            </Typography>
        </Box>
    );
};

export default UseCallbackDemo;
