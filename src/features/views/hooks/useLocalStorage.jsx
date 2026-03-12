import { useState } from "react";
import { Box, Typography, Button, TextField } from "@mui/material";

// Custom Hook: useLocalStorage
// Un hook propio que guarda y recupera datos del navegador

function useLocalStorage(clave, valorInicial) {
    const [valor, setValor] = useState(() => {
        const guardado = localStorage.getItem(clave);
        return guardado ? JSON.parse(guardado) : valorInicial;
    });

    const guardar = (nuevoValor) => {
        setValor(nuevoValor);
        localStorage.setItem(clave, JSON.stringify(nuevoValor));
    };

    const limpiar = () => {
        setValor(valorInicial);
        localStorage.removeItem(clave);
    };

    return [valor, guardar, limpiar];
}

const UseLocalStorageDemo = () => {
    const [equipo, setEquipo, limpiarEquipo] = useLocalStorage("equipoFavorito", "");
    const [input, setInput] = useState("");

    return (
        <Box sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h5" gutterBottom>💾 useLocalStorage (custom hook)</Typography>
            <Typography gutterBottom>
                Equipo favorito guardado: <strong>{equipo || "ninguno"}</strong>
            </Typography>
            <TextField
                placeholder="Escribe un equipo"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                size="small"
                sx={{ mb: 2, display: "block", mx: "auto", width: 250 }}
            />
            <Button variant="contained" onClick={() => setEquipo(input)} sx={{ mr: 1 }}>
                Guardar
            </Button>
            <Button variant="outlined" onClick={limpiarEquipo}>
                Limpiar
            </Button>
            <Typography variant="body2" sx={{ mt: 2, color: "gray" }}>
                Recarga la página — el dato se mantiene en el navegador
            </Typography>
        </Box>
    );
};

export default UseLocalStorageDemo;
