<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
 -->

# 🏆 SportShop

> Portal deportivo desarrollado con React + Vite + Material UI como proyecto del Taller 3.

---

## 📋 Descripción del Proyecto

**SportShop** es una aplicación web de página única (SPA) construida con React que simula un portal deportivo completo. Permite explorar noticias deportivas, navegar por una tienda de artículos, gestionar favoritos y compras, e iniciar sesión. El proyecto fue desarrollado como ejercicio práctico para aprender React Hooks, enrutamiento con React Router y diseño de interfaces con Material UI.

### ✨ Funcionalidades principales

- 🏠 **Inicio (Content)** — Hero animado, marcadores en vivo, deportes destacados y últimas noticias
- 🛍️ **Artículos** — Tienda con 8 productos deportivos, botón de compra y favoritos
- ⚙️ **Ofertas** — Galería interactiva de ejemplos de React Hooks
- 👤 **Mi Cuenta** — Formulario de login con validación de contraseña segura
- ❤️ **Mis Favoritos** — Lista de productos guardados con opción de comprar o eliminar
- 🛒 **Mis Compras** — Carrito con control de cantidad, total y confirmación de pedido
- 🌐 **Estado de conexión** — Detecta si el usuario está en línea o sin internet en tiempo real

---

## 🗂️ Estructura de Carpetas

```
t3-myfirtsApp/
├── public/
│   └── vite.svg
├── src/
│   ├── features/
│   │   ├── auth/
│   │   │   └── components/
│   │   │       ├── Myaccount.jsx       # Formulario de login
│   │   │       ├── Mybuys.jsx          # Carrito de compras
│   │   │       └── Myfavorities.jsx    # Lista de favoritos
│   │   ├── layout/
│   │   │   └── components/
│   │   │       ├── Header.jsx          # Barra de navegación
│   │   │       ├── Footer.jsx          # Pie de página
│   │   │       └── Content.jsx         # Página principal (Home)
│   │   ├── views/
│   │   │   └── components/
│   │   │       ├── Articles.jsx        # Tienda de productos
│   │   │       └── Offers.jsx          # Ejemplos de hooks
│   │   └── hooks/
│   │       ├── useStateDemo.jsx        # Ejemplo useState
│   │       ├── useEffectDemo.jsx       # Ejemplo useEffect
│   │       ├── useContextDemo.jsx      # Ejemplo useContext
│   │       ├── useRefDemo.jsx          # Ejemplo useRef
│   │       ├── useReducerDemo.jsx      # Ejemplo useReducer
│   │       ├── useMemoDemo.jsx         # Ejemplo useMemo
│   │       ├── useCallbackDemo.jsx     # Ejemplo useCallback
│   │       ├── useLocalStorageDemo.jsx # Custom hook localStorage
│   │       └── useOnlineStatusDemo.jsx # Custom hook estado de conexión
│   ├── shared/
│   │   ├── App.jsx                     # Componente raíz con rutas
│   │   ├── main.jsx                    # Punto de entrada
│   │   └── Routes.jsx                  # Definición de rutas
├── index.html                          # HTML principal con metadatos SEO
├── vite.config.js
└── package.json
```

---

## ⚛️ Hooks de React — Guía de Ejemplos

Todos los ejemplos están en `src/features/hooks/` y se visualizan en la ruta `/Offers`.

---

### 🔵 useState

Guarda un valor en el componente y actualiza la pantalla cada vez que cambia.

```jsx
const [goles, setGoles] = useState(0);

<Button onClick={() => setGoles(goles + 1)}>+ Gol</Button>
```

**Ejemplo en el proyecto:** contador de goles con botón de reinicio.

---

### 🟢 useEffect

Ejecuta código cuando el componente se monta o cuando cambia una dependencia. Retorna una función de limpieza para evitar fugas de memoria.

```jsx
useEffect(() => {
  const intervalo = setInterval(() => {
    setSegundos(s => s + 1);
  }, 1000);
  return () => clearInterval(intervalo); // limpieza
}, [corriendo]);
```

**Ejemplo en el proyecto:** cronómetro deportivo que inicia y pausa con un botón.

---

### 🟣 useContext

Comparte datos entre componentes sin necesidad de pasar props manualmente de padre a hijo.

```jsx
// 1. Crear contexto
const DeporteContext = createContext();

// 2. Proveer
<DeporteContext.Provider value={{ equipo, goles }}>
  <Marcador />
</DeporteContext.Provider>

// 3. Consumir en el hijo
const { equipo, goles } = useContext(DeporteContext);
```

**Ejemplo en el proyecto:** componente `Marcador` que lee equipo y goles del contexto sin recibir props.

---

### 🟡 useRef

Accede directamente a un elemento del DOM sin causar re-render del componente.

```jsx
const inputRef = useRef(null);

const enfocar = () => {
  inputRef.current.focus(); // accede al DOM directamente
};

<TextField inputRef={inputRef} />
```

**Ejemplo en el proyecto:** botón que enfoca y limpia un input de nombre de jugador.

---

### 🟠 useReducer

Maneja estados complejos con múltiples acciones. Ideal cuando el estado depende de varias operaciones.

```jsx
const reducer = (estado, accion) => {
  switch (accion.type) {
    case "GOL":     return { ...estado, goles: estado.goles + 1 };
    case "TARJETA": return { ...estado, tarjetas: estado.tarjetas + 1 };
    default:        return estado;
  }
};

const [estado, dispatch] = useReducer(reducer, { goles: 0, tarjetas: 0 });

dispatch({ type: "GOL" });
```

**Ejemplo en el proyecto:** simulador de partido con goles, tarjetas y botón de reinicio.

---

### 🔴 useMemo

Memoriza el resultado de un cálculo costoso. Solo recalcula cuando cambian sus dependencias.

```jsx
const filtrados = useMemo(() => {
  return jugadores.filter(j => j.goles >= minGoles);
}, [minGoles]); // solo recalcula si cambia minGoles
```

**Ejemplo en el proyecto:** filtro de jugadores por cantidad de goles sin recalcular en cada render.

---

### 🟤 useCallback

Memoriza una función para que no se recree en cada render. Útil cuando se pasa como prop a componentes hijos.

```jsx
const agregarGol = useCallback(() => {
  setGoles(g => g + 1);
}, []); // nunca se recrea
```

**Ejemplo en el proyecto:** función de agregar gol que persiste entre re-renders del componente.

---

### 💾 useLocalStorage *(Custom Hook)*

Hook personalizado que guarda y recupera datos del `localStorage` del navegador automáticamente.

```jsx
function useLocalStorage(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    const guardado = localStorage.getItem(clave);
    return guardado ? JSON.parse(guardado) : valorInicial;
  });

  const guardar = (nuevoValor) => {
    setValor(nuevoValor);
    localStorage.setItem(clave, JSON.stringify(nuevoValor));
  };

  return [valor, guardar];
}

// Uso
const [equipo, setEquipo] = useLocalStorage("equipoFavorito", "");
```

**Ejemplo en el proyecto:** guarda el equipo favorito del usuario y persiste al recargar la página.

---

### 🌐 useOnlineStatus *(Custom Hook)*

Hook personalizado que detecta en tiempo real si el usuario tiene conexión a internet.

```jsx
function useOnlineStatus() {
  const [enLinea, setEnLinea] = useState(navigator.onLine);

  useEffect(() => {
    const conectado    = () => setEnLinea(true);
    const desconectado = () => setEnLinea(false);

    window.addEventListener("online",  conectado);
    window.addEventListener("offline", desconectado);

    return () => {
      window.removeEventListener("online",  conectado);
      window.removeEventListener("offline", desconectado);
    };
  }, []);

  return enLinea;
}

// Uso
const enLinea = useOnlineStatus();
```

**Ejemplo en el proyecto:** muestra ícono y mensaje de 🟢 Conectado / 🔴 Desconectado en tiempo real.

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| React | 18+ | Librería principal de UI |
| Vite | 5+ | Bundler y servidor de desarrollo |
| Material UI (MUI) | 6+ | Componentes de interfaz |
| React Router DOM | 6+ | Enrutamiento SPA con HashRouter |
| JavaScript (ES6+) | — | Lenguaje base |

---

## 🚀 Instalación y Uso

```bash
# 1. Clonar el repositorio
git clone https://github.com/emilypat25-cripto/t3-myfirtsApp.git

# 2. Entrar a la carpeta
cd t3-myfirtsApp

# 3. Instalar dependencias
npm install

# 4. Correr en desarrollo
npm run dev
```

Abrir en el navegador: `http://localhost:5173`

---

## 👩‍💻 Autor

Desarrollado por **emilypat25** como parte del Taller 3 de desarrollo web con React.

🔗 [GitHub](https://github.com/emilypat25-cripto)

---

*Desarrollado con ❤️ y ⚽ usando React + MUI*