import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
import {
  StyledEngineProvider,
  ThemeProvider,
  createTheme,
} from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import React from 'react';

import '../styles/global.css';

export type LayoutProps = { children?: React.ReactNode };

function useTheme() {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');

  const theme = React.useMemo(() => {
    const fontFamily = [
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(',');

    return createTheme({
      palette: {
        mode: prefersDark ? 'dark' : 'light',
      },
      typography: {
        fontFamily,
      },
    });
  }, [prefersDark]);

  return { theme, prefersDark };
}

export default function Layout(props: LayoutProps) {
  const { children } = props;
  const { theme } = useTheme();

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
