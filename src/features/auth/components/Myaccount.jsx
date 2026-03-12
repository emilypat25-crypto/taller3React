import React, { useState } from "react";
import {
  Box, Typography, TextField, Button, Checkbox,
  FormControlLabel, Divider, IconButton, InputAdornment,
  Link, Paper, Alert, LinearProgress
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

// ─── Paleta ──────────────────────────────────────────────────────────────────
const C = {
  green: "#4CAF82",
  greenLight: "#E8F5EE",
  greenDark: "#2E7D5A",
  blue: "#1565C0",
  white: "#FFFFFF",
  dark: "#1A2E22",
  gray: "#F5F7F5",
  textMuted: "#6B7C72",
  error: "#E53935",
};

// ─── Reglas de contraseña ─────────────────────────────────────────────────────
const passwordRules = [
  { label: "Mínimo 8 caracteres", test: (v) => v.length >= 8 },
  { label: "Una letra mayúscula (A-Z)", test: (v) => /[A-Z]/.test(v) },
  { label: "Una letra minúscula (a-z)", test: (v) => /[a-z]/.test(v) },
  { label: "Un número (0-9)", test: (v) => /[0-9]/.test(v) },
  { label: "Un carácter especial (!@#$…)", test: (v) => /[!@#$%^&*(),.?":{}|<>]/.test(v) },
];

// ─── Fuerza de contraseña ─────────────────────────────────────────────────────
const getPasswordStrength = (password) => {
  const passed = passwordRules.filter((r) => r.test(password)).length;
  if (passed <= 1) return { value: 20, label: "Muy débil", color: C.error };
  if (passed === 2) return { value: 40, label: "Débil", color: "#FF7043" };
  if (passed === 3) return { value: 60, label: "Regular", color: "#FFC107" };
  if (passed === 4) return { value: 80, label: "Fuerte", color: C.green };
  return { value: 100, label: "Muy fuerte", color: C.greenDark };
};

// ─── Componente ───────────────────────────────────────────────────────────────
const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showRules, setShowRules] = useState(false);

  const strength = form.password ? getPasswordStrength(form.password) : null;

  const validate = () => {
    const newErrors = {};

    // Validar email
    if (!form.email) {
      newErrors.email = "El correo es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Ingresa un correo válido";
    }

    // Validar contraseña
    if (!form.password) {
      newErrors.password = "La contraseña es obligatoria";
    } else {
      const failedRules = passwordRules.filter((r) => !r.test(form.password));
      if (failedRules.length > 0) {
        newErrors.password = "La contraseña no cumple todos los requisitos";
      }
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <Box sx={{
      minHeight: "100vh",
      background: `linear-gradient(135deg, ${C.greenDark} 0%, ${C.blue} 100%)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      px: 2, py: 4,
    }}>
      <Paper elevation={6} sx={{
        width: "100%", maxWidth: 440,
        borderRadius: 4, overflow: "hidden",
      }}>

        {/* ── Header del card ── */}
        <Box sx={{
          background: `linear-gradient(90deg, ${C.greenDark} 0%, ${C.blue} 100%)`,
          py: 3, textAlign: "center",
        }}>
          <Box sx={{
            bgcolor: "rgba(255,255,255,0.15)", borderRadius: "50%",
            width: 56, height: 56, display: "flex",
            alignItems: "center", justifyContent: "center", mx: "auto", mb: 1,
          }}>
            <EmojiEventsIcon sx={{ color: C.white, fontSize: 30 }} />
          </Box>
          <Typography sx={{
            fontFamily: "'Oswald', sans-serif", fontWeight: 700,
            fontSize: "1.5rem", color: C.white, letterSpacing: 1,
          }}>
            SPORT<span style={{ color: "#A5D6B7" }}>HUB</span>
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8rem" }}>
            Tu portal deportivo
          </Typography>
        </Box>

        {/* ── Formulario ── */}
        <Box sx={{ p: 4 }}>
          <Typography variant="h6" sx={{
            fontFamily: "'Oswald', sans-serif", fontWeight: 700,
            color: C.dark, mb: 3, textAlign: "center", fontSize: "1.3rem",
          }}>
            Bienvenido
          </Typography>

          {/* Éxito */}
          {submitted && (
            <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
              ¡Sesión iniciada correctamente!
            </Alert>
          )}

          {/* ── Campo email ── */}
          <TextField
            fullWidth
            label="Correo electrónico"
            name="email"
            value={form.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            size="small"
            sx={{ mb: 2.5, ...inputStyle }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon sx={{ color: errors.email ? C.error : C.green, fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
          />

          {/* ── Campo contraseña ── */}
          <TextField
            fullWidth
            label="Contraseña"
            name="password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={handleChange}
            onFocus={() => setShowRules(true)}
            error={!!errors.password}
            helperText={errors.password}
            size="small"
            sx={{ mb: 1, ...inputStyle }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: errors.password ? C.error : C.green, fontSize: 20 }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} size="small">
                    {showPassword
                      ? <VisibilityOffIcon sx={{ fontSize: 18, color: C.textMuted }} />
                      : <VisibilityIcon sx={{ fontSize: 18, color: C.textMuted }} />
                    }
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* ── Barra de fuerza ── */}
          {form.password && strength && (
            <Box sx={{ mb: 1.5 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                <Typography sx={{ fontSize: "0.72rem", color: C.textMuted }}>Fuerza de contraseña</Typography>
                <Typography sx={{ fontSize: "0.72rem", color: strength.color, fontWeight: 700 }}>
                  {strength.label}
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={strength.value}
                sx={{
                  height: 5, borderRadius: 3,
                  bgcolor: "#e0e0e0",
                  "& .MuiLinearProgress-bar": { bgcolor: strength.color, borderRadius: 3 },
                }}
              />
            </Box>
          )}

          {/* ── Reglas de contraseña ── */}
          {showRules && form.password && (
            <Box sx={{ bgcolor: C.gray, borderRadius: 2, p: 1.5, mb: 2 }}>
              {passwordRules.map((rule, i) => {
                const ok = rule.test(form.password);
                return (
                  <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 0.3 }}>
                    {ok
                      ? <CheckCircleIcon sx={{ fontSize: 14, color: C.green }} />
                      : <CancelIcon sx={{ fontSize: 14, color: "#ccc" }} />
                    }
                    <Typography sx={{ fontSize: "0.75rem", color: ok ? C.greenDark : C.textMuted }}>
                      {rule.label}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          )}

          {/* ── Recordarme y olvidé contraseña ── */}
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  size="small"
                  sx={{ color: C.green, "&.Mui-checked": { color: C.green } }}
                />
              }
              label={<Typography sx={{ fontSize: "0.85rem", color: C.textMuted }}>Recuérdame</Typography>}
            />
            <Link href="#" underline="hover" sx={{ fontSize: "0.85rem", color: C.blue, cursor: "pointer" }}>
              ¿Olvidaste tu contraseña?
            </Link>
          </Box>

          {/* ── Botón iniciar sesión ── */}
          <Button
            fullWidth
            variant="contained"
            onClick={handleSubmit}
            sx={{
              bgcolor: C.blue,
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700, letterSpacing: 2,
              fontSize: "0.95rem", py: 1.3,
              borderRadius: "25px",
              "&:hover": { bgcolor: C.greenDark },
              transition: "all 0.2s",
            }}
          >
            INICIAR SESIÓN
          </Button>

          {/* ── Divisor ── */}
          <Divider sx={{ my: 2.5 }}>
            <Typography sx={{ color: C.textMuted, fontSize: "0.8rem", px: 1 }}>o</Typography>
          </Divider>

          {/* ── Registro ── */}
          <Typography sx={{ textAlign: "center", fontSize: "0.88rem", color: C.textMuted }}>
            ¿No tienes cuenta?{" "}
            <Link href="#" underline="hover" sx={{ color: C.blue, fontWeight: 700, cursor: "pointer" }}>
              Regístrate
            </Link>
          </Typography>
        </Box>
      </Paper>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap');
      `}</style>
    </Box>
  );
};

// ─── Estilos reutilizables para inputs ───────────────────────────────────────
const inputStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    "&:hover fieldset": { borderColor: "#4CAF82" },
    "&.Mui-focused fieldset": { borderColor: "#4CAF82" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#4CAF82" },
};

export default Login;
