import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import {
  StyledEngineProvider,
  ThemeProvider,
  createTheme,
} from "@mui/material/styles";
import React from "react";

export default function ThemeProviderLayout(props: {
  children?: React.ReactNode;
}) {
  const { children } = props;

  const theme = React.useMemo(
    () => createTheme({ palette: { mode: "dark" } }),
    [],
  );

  return (
    <React.StrictMode>
      <StyledEngineProvider enableCssLayer={true}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
          {children}
        </ThemeProvider>
      </StyledEngineProvider>
    </React.StrictMode>
  );
}
