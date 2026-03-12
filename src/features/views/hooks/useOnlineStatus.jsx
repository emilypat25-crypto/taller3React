import { useState, useEffect } from "react";
import { Box, Typography, Chip } from "@mui/material";
import WifiIcon from "@mui/icons-material/Wifi";
import WifiOffIcon from "@mui/icons-material/WifiOff";

// Custom Hook: useOnlineStatus
// Detecta si el usuario está conectado o desconectado de internet

function useOnlineStatus() {
    const [enLinea, setEnLinea] = useState(navigator.onLine);

    useEffect(() => {
        const conectado = () => setEnLinea(true);
        const desconectado = () => setEnLinea(false);

        window.addEventListener("online", conectado);
        window.addEventListener("offline", desconectado);

        return () => {
            window.removeEventListener("online", conectado);
            window.removeEventListener("offline", desconectado);
        };
    }, []);

    return enLinea;
}

// ── Componente que usa el hook ────────────────────────────────────────────────
const UseOnlineStatusDemo = () => {
    const enLinea = useOnlineStatus();

    return (
        <Box sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h5" gutterBottom>
                🌐 useOnlineStatus (custom hook)
            </Typography>

            <Box sx={{ my: 3 }}>
                {enLinea ? (
                    <WifiIcon sx={{ fontSize: 80, color: "#4CAF82" }} />
                ) : (
                    <WifiOffIcon sx={{ fontSize: 80, color: "#E53935" }} />
                )}
            </Box>

            <Chip
                label={enLinea ? "🟢 Conectado" : "🔴 Desconectado"}
                sx={{
                    bgcolor: enLinea ? "#E8F5EE" : "#FDECEA",
                    color: enLinea ? "#2E7D5A" : "#E53935",
                    fontWeight: 700,
                    fontSize: "1rem",
                    px: 2, py: 2.5,
                    mb: 2,
                }}
            />

            <Typography variant="body2" color="text.secondary">
                {enLinea
                    ? "Tu conexión a internet está activa."
                    : "Sin conexión. Revisa tu red."}
            </Typography>

            <Typography variant="body2" sx={{ mt: 2, color: "gray" }}>
                Desactiva el WiFi o los datos para ver el cambio en tiempo real.
            </Typography>
        </Box>
    );
};

export default UseOnlineStatusDemo;
