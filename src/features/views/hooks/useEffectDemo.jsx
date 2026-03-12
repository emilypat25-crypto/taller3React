import { useState, useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";

// useEffect: ejecuta código cuando el componente se monta o cuando cambia una dependencia

const UseEffectDemo = () => {
    const [segundos, setSegundos] = useState(0);
    const [corriendo, setCorriendo] = useState(false);

    useEffect(() => {
        if (!corriendo) return;
        const intervalo = setInterval(() => {
            setSegundos((s) => s + 1);
        }, 1000);
        return () => clearInterval(intervalo); // limpieza al desmontar
    }, [corriendo]);

    return (
        <Box sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h5" gutterBottom>⏱ useEffect</Typography>
            <Typography variant="h3" color="primary" gutterBottom>{segundos}s</Typography>
            <Typography gutterBottom>Cronómetro deportivo</Typography>
            <Button variant="contained" onClick={() => setCorriendo(!corriendo)} sx={{ mr: 1 }}>
                {corriendo ? "Pausar" : "Iniciar"}
            </Button>
            <Button variant="outlined" onClick={() => { setCorriendo(false); setSegundos(0); }}>
                Reiniciar
            </Button>
        </Box>
    );
};

export default UseEffectDemo;
