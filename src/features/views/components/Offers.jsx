import { Container, Grid, Typography } from "@mui/material";
import React from "react";

// Importación de los hooks demo
import UseStateDemo from "../hooks/useStateDemo";
import UseEffectDemo from "../hooks/useEffectDemo";
import UseRefDemo from "../hooks/useRefDemo";
import { UseReducerDemo } from "../hooks/useReducerDemo";
// import { UseMemoDemo } from "../hooks/useMemoDemo";
import UseCallbackDemo from "../hooks/useCallbackDemo";
// import UseLocalStorageDemo from "../hooks/useLocalStorage";
import UseOnlineStatusDemo from "../hooks/useOnlineStatus";

export const Offers = () => {

    return (

        <Container sx={{ marginTop: 4 }}>

            {/* Título */}
            <Typography variant="h4" gutterBottom>
                Ejemplos de React Hooks
            </Typography>

            <Grid container spacing={3}>

                {/* useState */}
                <Grid item xs={12} md={6}>
                    <UseStateDemo />
                </Grid>

                {/* useEffect */}
                <Grid item xs={12} md={6}>
                    <UseEffectDemo />
                </Grid>

                {/* useRef */}
                <Grid item xs={12} md={6}>
                    <UseRefDemo />
                </Grid>

                {/* useReducer */}
                <Grid item xs={12} md={6}>
                    <UseReducerDemo />
                </Grid>

                {/* useMemo */}
                {/* <Grid item xs={12} md={6}>
                    <UseMemoDemo />
                </Grid> */}

                {/* useCallback */}
                <Grid item xs={12} md={6}>
                    <UseCallbackDemo />
                </Grid>

                {/* useOnlineStatus */}
                <Grid item xs={12} md={6}>
                    <UseOnlineStatusDemo />
                </Grid>

                {/* useLocalStorage
                <Grid item xs={12} md={6}>
                    <UseLocalStorageDemo />
                </Grid> */}

            </Grid>

        </Container>

    );

};